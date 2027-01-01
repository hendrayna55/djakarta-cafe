<?php

namespace App\Support;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\ProductVariant;
use Closure;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

/**
 * Alur pesanan:
 * pelanggan kirim -> kasir cek & konfirmasi -> diproses per item -> selesai -> dibayar.
 * Stok dipotong saat kasir mengonfirmasi, bukan saat pelanggan mengirim.
 */
class OrderFlow
{
    public static function submit(array $data, ?int $userId): Order
    {
        // Lock agar dua pesanan bersamaan tidak mendapat nomor yang sama
        return Cache::lock('order-code', 10)->block(5, function () use ($data, $userId) {
            Order::expireOverdue();

            return DB::transaction(function () use ($data, $userId) {
                $lines = self::priceLines($data['items']);

                $order = Order::create([
                    'code' => Order::generateCode(),
                    'confirm_code' => Order::generateConfirmCode(),
                    'access_token' => Str::random(40),
                    'status' => Order::WAITING,
                    'payment_status' => Order::UNPAID,
                    'type' => $data['type'],
                    'customer_name' => $data['customer_name'],
                    'customer_email' => $data['customer_email'] ?? null,
                    'user_id' => $userId,
                    'total' => self::sumTotal($lines),
                    'expires_at' => now()->addMinutes(Order::VERIFY_MINUTES),
                ]);

                $lines->each(fn (array $line) => $order->items()->create($line));

                return $order;
            });
        });
    }

    /** Menambah menu ke pesanan yang belum dibayar. */
    public static function addItems(Order $order, array $items): Order
    {
        return self::locked($order, 'items', function (Order $order) use ($items) {
            if (! $order->isOpen()) {
                self::fail('items', 'Pesanan ini sudah ditutup. Silakan buat pesanan baru.');
            }

            $isWaiting = $order->status === Order::WAITING;
            // Item yang belum dikonfirmasi belum memotong stok, jadi ikut dihitung
            $lines = self::priceLines($items, $isWaiting ? $order->items : collect());

            if (! $isWaiting) {
                self::takeStock($lines, 'items');
            }

            $lines->each(fn (array $line) => $order->items()->create($line));

            $order->update([
                'status' => $isWaiting ? Order::WAITING : Order::PROCESSING,
                'completed_at' => null,
                'total' => self::sumTotal($order->items()->get()),
            ]);
        });
    }

    /** Kasir mengubah jumlah sebelum konfirmasi; jumlah 0 menghapus item. */
    public static function updateItem(Order $order, OrderItem $item, int $quantity): Order
    {
        return self::locked($order, 'items', function (Order $order) use ($item, $quantity) {
            self::requireStatus($order, Order::WAITING, 'items');

            $item = $order->items->find($item->id) ?? self::fail('items', 'Item tidak ditemukan.');

            if ($quantity === 0 && $order->items->count() === 1) {
                $order->update(['status' => Order::CANCELLED]);

                return;
            }

            $quantity === 0 ? $item->delete() : $item->update(['quantity' => $quantity]);

            $order->update(['total' => self::sumTotal($order->items()->get())]);
        });
    }

    /** Kasir mencocokkan kode konfirmasi lalu meneruskan pesanan ke dapur. */
    public static function confirm(Order $order, string $confirmCode): Order
    {
        return self::locked($order, 'confirm_code', function (Order $order) use ($confirmCode) {
            self::requireStatus($order, Order::WAITING, 'confirm_code');

            if ($order->confirm_code !== $confirmCode) {
                self::fail('confirm_code', 'Kode konfirmasi tidak cocok.');
            }

            self::takeStock($order->items->toArray(), 'confirm_code');

            $order->update([
                'status' => Order::PROCESSING,
                'verified_at' => now(),
                'expires_at' => null,
            ]);
        });
    }

    /** Satu item selesai diantar; pesanan otomatis selesai setelah item terakhir. */
    public static function completeItem(Order $order, OrderItem $item): Order
    {
        return self::locked($order, 'status', function (Order $order) use ($item) {
            self::requireStatus($order, Order::PROCESSING, 'status');

            $item = $order->items->find($item->id) ?? self::fail('status', 'Item tidak ditemukan.');
            $item->update(['status' => OrderItem::DONE, 'done_at' => now()]);

            if ($order->items->every(fn (OrderItem $line) => $line->status === OrderItem::DONE)) {
                $order->update(['status' => Order::DONE, 'completed_at' => now()]);
            }
        });
    }

    public static function pay(Order $order, string $method): Order
    {
        return self::locked($order, 'status', function (Order $order) use ($method) {
            if ($order->status !== Order::DONE || $order->isPaid()) {
                self::fail('status', 'Pembayaran hanya untuk pesanan selesai yang belum dibayar.');
            }

            $order->update([
                'payment_status' => Order::PAID,
                'payment_method' => $method,
                'paid_at' => now(),
            ]);
        });
    }

    public static function cancel(Order $order): Order
    {
        return self::locked($order, 'status', function (Order $order) {
            if (! $order->isCancellable()) {
                self::fail('status', 'Pesanan ini sudah tidak bisa dibatalkan.');
            }

            if ($order->status === Order::PROCESSING) {
                self::returnStock($order->items);
            }

            $order->update(['status' => Order::CANCELLED]);
        });
    }

    /** Menjalankan perubahan pada order yang barisnya dikunci. */
    private static function locked(Order $order, string $errorKey, Closure $change): Order
    {
        Order::expireOverdue();

        return DB::transaction(function () use ($order, $errorKey, $change) {
            $order = Order::with('items')->lockForUpdate()->find($order->id)
                ?? self::fail($errorKey, 'Pesanan tidak ditemukan.');

            $change($order);

            return $order->load('items');
        });
    }

    /** Harga dan stok selalu diambil dari database, bukan dari browser. */
    private static function priceLines(array $items, ?Collection $existing = null): Collection
    {
        $products = Product::with('variants')
            ->where('is_active', true)
            ->whereIn('id', array_column($items, 'product_id'))
            ->get()
            ->keyBy('id');

        $requested = [];

        foreach ($existing ?? [] as $line) {
            $key = $line->product_id.':'.$line->product_variant_id;
            $requested[$key] = ($requested[$key] ?? 0) + $line->quantity;
        }

        return collect($items)->map(function (array $item) use ($products, &$requested) {
            $product = $products->get($item['product_id'])
                ?? self::fail('items', 'Ada menu yang sudah tidak tersedia. Muat ulang halaman.');

            $variant = null;

            if ($product->variants->isNotEmpty()) {
                $variant = $product->variants->firstWhere('id', $item['variant_id'] ?? null)
                    ?? self::fail('items', "Pilih kembali varian {$product->title}.");
            }

            $name = trim($product->title.' '.$variant?->label);
            $stock = $variant ? $variant->stock : $product->stock;
            $key = $product->id.':'.$variant?->id;
            $requested[$key] = ($requested[$key] ?? 0) + $item['quantity'];

            if ($requested[$key] > $stock) {
                self::fail('items', "Stok {$name} tinggal {$stock}.");
            }

            return [
                'product_id' => $product->id,
                'product_variant_id' => $variant?->id,
                'product_name' => $product->title,
                'variant_label' => $variant?->label,
                'price' => $variant?->price ?? $product->price,
                'quantity' => $item['quantity'],
                'note' => $item['note'] ?? null,
            ];
        });
    }

    private static function takeStock(iterable $lines, string $errorKey): void
    {
        foreach (self::groupByStock($lines) as $line) {
            $product = Product::lockForUpdate()->find($line['product_id']);
            $holder = $line['product_variant_id']
                ? ProductVariant::lockForUpdate()->find($line['product_variant_id'])
                : $product;

            if (! $product || ! $holder || $holder->stock < $line['quantity']) {
                self::fail($errorKey, "Stok {$line['name']} tidak mencukupi.");
            }

            $holder->update(['stock' => $holder->stock - $line['quantity']]);
            $product->syncStock();
        }
    }

    private static function returnStock(iterable $lines): void
    {
        foreach (self::groupByStock($lines) as $line) {
            $product = Product::withTrashed()->lockForUpdate()->find($line['product_id']);
            $holder = $line['product_variant_id']
                ? ProductVariant::withTrashed()->lockForUpdate()->find($line['product_variant_id'])
                : $product;

            if ($product && $holder) {
                $holder->update(['stock' => $holder->stock + $line['quantity']]);
                $product->syncStock();
            }
        }
    }

    /** Menjumlahkan baris yang memakai stok yang sama (beda catatan). */
    private static function groupByStock(iterable $lines): Collection
    {
        return collect($lines)
            ->groupBy(fn ($line) => $line['product_id'].':'.$line['product_variant_id'])
            ->map(fn (Collection $group) => [
                'product_id' => $group->first()['product_id'],
                'product_variant_id' => $group->first()['product_variant_id'],
                'name' => trim($group->first()['product_name'].' '.$group->first()['variant_label']),
                'quantity' => $group->sum('quantity'),
            ]);
    }

    private static function sumTotal(Collection $lines): int
    {
        return (int) $lines->sum(fn ($line) => $line['price'] * $line['quantity']);
    }

    private static function requireStatus(Order $order, string $status, string $errorKey): void
    {
        if ($order->status !== $status) {
            self::fail($errorKey, 'Status pesanan sudah berubah: '.Order::STATUS_LABELS[$order->status].'.');
        }
    }

    private static function fail(string $key, string $message): never
    {
        throw ValidationException::withMessages([$key => $message]);
    }
}
