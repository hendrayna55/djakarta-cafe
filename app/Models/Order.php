<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Order extends Model
{
    use Trackable;

    public const WAITING = 'waiting';

    public const PROCESSING = 'processing';

    public const DONE = 'done';

    public const CANCELLED = 'cancelled';

    public const EXPIRED = 'expired';

    public const UNPAID = 'unpaid';

    public const PAID = 'paid';

    public const STATUS_LABELS = [
        self::WAITING => 'Menunggu konfirmasi',
        self::PROCESSING => 'Sedang diproses',
        self::DONE => 'Selesai',
        self::CANCELLED => 'Dibatalkan',
        self::EXPIRED => 'Hangus',
    ];

    public const TYPE_LABELS = ['dine_in' => 'Dine In', 'take_away' => 'Take Away'];

    public const PAYMENT_METHODS = ['cash' => 'Tunai', 'card' => 'Kartu', 'paypay' => 'PayPay'];

    /** Batas waktu menyebutkan kode konfirmasi ke kasir. */
    public const VERIFY_MINUTES = 15;

    /** Zona waktu cafe (Osaka), untuk nomor order dan struk. Data tetap disimpan dalam UTC. */
    public const TIMEZONE = 'Asia/Tokyo';

    protected $table = 'th_orders';

    protected $guarded = ['id'];

    protected $hidden = ['confirm_code', 'access_token'];

    protected $casts = [
        'total' => 'integer',
        'expires_at' => 'datetime',
        'verified_at' => 'datetime',
        'completed_at' => 'datetime',
        'paid_at' => 'datetime',
    ];

    public function items(): HasMany
    {
        return $this->hasMany(OrderItem::class, 'order_id')->orderBy('id');
    }

    /** Order yang belum dibayar dan belum batal: masih boleh ditambah menu. */
    public function scopeOpen(Builder $query): void
    {
        $query->where('payment_status', self::UNPAID)
            ->whereIn('status', [self::WAITING, self::PROCESSING, self::DONE]);
    }

    public function isOpen(): bool
    {
        return $this->payment_status === self::UNPAID
            && in_array($this->status, [self::WAITING, self::PROCESSING, self::DONE], true);
    }

    public function isPaid(): bool
    {
        return $this->payment_status === self::PAID;
    }

    /** Pesanan hanya bisa dibatalkan selama belum ada menu yang diantar. */
    public function isCancellable(): bool
    {
        return $this->status === self::WAITING
            || ($this->status === self::PROCESSING
                && $this->items->every(fn (OrderItem $item) => $item->status !== OrderItem::DONE));
    }

    /** Menghanguskan order yang tidak dikonfirmasi tepat waktu. */
    public static function expireOverdue(): void
    {
        static::where('status', self::WAITING)
            ->where('expires_at', '<=', now())
            ->get()
            ->each(fn (Order $order) => $order->update(['status' => self::EXPIRED]));
    }

    /** Nomor order yyyymmddhhiiss; detik berikutnya dipakai jika sudah terisi. */
    public static function generateCode(): string
    {
        $time = now(self::TIMEZONE);
        while (static::withTrashed()->where('code', $time->format('YmdHis'))->exists()) {
            $time->addSecond();
        }

        return $time->format('YmdHis');
    }

    /** Kode konfirmasi 1-4 digit, unik di antara order yang belum dibayar. */
    public static function generateConfirmCode(): string
    {
        $used = static::open()->pluck('confirm_code')->flip();

        do {
            $code = (string) random_int(1, 9999);
        } while ($used->has($code));

        return $code;
    }

    /** Bentuk data order untuk halaman React, tanpa kode konfirmasi. */
    public function toSummary(): array
    {
        return [
            'id' => $this->id,
            'code' => $this->code,
            'status' => $this->status,
            'statusLabel' => self::STATUS_LABELS[$this->status],
            'typeLabel' => self::TYPE_LABELS[$this->type],
            'customerName' => $this->customer_name,
            'customerEmail' => $this->customer_email,
            'total' => $this->total,
            'isPaid' => $this->isPaid(),
            'paymentMethodLabel' => self::PAYMENT_METHODS[$this->payment_method] ?? null,
            'createdAt' => $this->created_at->toIso8601String(),
            'expiresAt' => $this->expires_at?->toIso8601String(),
            'items' => $this->items
                ->map(fn (OrderItem $item) => [
                    'id' => $item->id,
                    'productId' => $item->product_id,
                    'name' => $item->product_name,
                    'variant' => $item->variant_label,
                    'price' => $item->price,
                    'quantity' => $item->quantity,
                    'note' => $item->note,
                    'isDone' => $item->status === OrderItem::DONE,
                    // Ditambahkan setelah pesanan dikonfirmasi kasir
                    'isAdditional' => $this->verified_at !== null && $item->created_at->gt($this->verified_at),
                ])
                ->all(),
        ];
    }
}
