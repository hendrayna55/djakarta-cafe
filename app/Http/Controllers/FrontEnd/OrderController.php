<?php

namespace App\Http\Controllers\FrontEnd;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\ProductRating;
use App\Support\AppSettings;
use App\Support\LandingContent;
use App\Support\OrderFlow;
use App\Support\OrderMailer;
use App\Support\OrderReceipt;
use Illuminate\Contracts\View\View;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Inertia\Response;

class OrderController extends Controller
{
    /** Token pesanan yang dibuat dari browser ini. */
    private const SESSION_KEY = 'order_tokens';

    public function index(Request $request): Response
    {
        return inertia('FrontEnd/Order/Order', [
            'content' => LandingContent::get(),
            'productId' => $request->integer('product') ?: null,
            'acceptingOrders' => AppSettings::acceptsOrders(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $this->ensureAcceptingOrders();

        $data = $request->validate([
            'type' => ['required', 'in:dine_in,take_away'],
            'customer_name' => ['required', 'string', 'max:100'],
            'customer_email' => ['nullable', 'email', 'max:255'],
            ...$this->itemRules(),
        ], [
            'customer_name.required' => 'Isi nama pemesan.',
            'customer_email.email' => 'Format email tidak valid.',
        ]);

        $order = OrderFlow::submit($data, $request->user()?->id);

        $request->session()->push(self::SESSION_KEY, $order->access_token);
        OrderMailer::placed($order);

        return redirect()->route('order.show', $order->access_token);
    }

    /** Daftar pesanan milik pengunjung dan form pencarian. */
    public function track(Request $request): Response
    {
        Order::expireOverdue();

        $tokens = $request->session()->get(self::SESSION_KEY, []);
        $userId = $request->user()?->id;

        $orders = Order::with('items')
            ->where(fn ($query) => $query
                ->whereIn('access_token', $tokens)
                ->when($userId, fn ($query) => $query->orWhere('user_id', $userId)))
            ->latest('id')
            ->take(10)
            ->get()
            ->map(fn (Order $order) => [...$order->toSummary(), 'token' => $order->access_token]);

        return inertia('FrontEnd/Order/Track', [
            'orders' => $orders,
            'content' => fn () => LandingContent::get(),
        ]);
    }

    /** Membuka pesanan dengan nomor order dan kode konfirmasi. */
    public function find(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'code' => ['required', 'digits:14'],
            'confirm_code' => ['required', 'digits_between:1,4'],
        ]);

        $order = Order::where('code', $data['code'])
            ->where('confirm_code', (string) (int) $data['confirm_code'])
            ->first();

        if (! $order) {
            throw ValidationException::withMessages(['code' => 'Pesanan tidak ditemukan.']);
        }

        $request->session()->push(self::SESSION_KEY, $order->access_token);

        return redirect()->route('order.show', $order->access_token);
    }

    public function show(string $token): Response
    {
        $order = $this->findByToken($token);
        $ratings = ProductRating::whereIn('order_item_id', $order->items->pluck('id'))
            ->pluck('rating', 'order_item_id');

        return inertia('FrontEnd/Order/Show', [
            'token' => $token,
            'order' => [
                ...$order->toSummary(),
                'confirmCode' => $order->isOpen() ? $order->confirm_code : null,
                'canAdd' => $order->isOpen(),
            ],
            // Objek agar kuncinya tetap id item saat dikirim sebagai JSON
            'ratings' => (object) $ratings->all(),
            // Tidak ikut dimuat ulang saat pembaruan status berkala
            'content' => fn () => LandingContent::get(),
        ]);
    }

    public function add(string $token): Response|RedirectResponse
    {
        $order = $this->findByToken($token);

        if (! $order->isOpen()) {
            return redirect()->route('order.show', $token);
        }

        return inertia('FrontEnd/Order/Order', [
            'content' => LandingContent::get(),
            'existingOrder' => ['token' => $token, 'code' => $order->code],
            'acceptingOrders' => AppSettings::acceptsOrders(),
        ]);
    }

    public function addItems(Request $request, string $token): RedirectResponse
    {
        $this->ensureAcceptingOrders();

        $data = $request->validate($this->itemRules());

        OrderFlow::addItems($this->findByToken($token), $data['items']);

        return redirect()->route('order.show', $token);
    }

    public function rate(Request $request, string $token, OrderItem $item): RedirectResponse
    {
        $order = $this->findByToken($token);

        abort_unless($item->order_id === $order->id && $item->status === OrderItem::DONE, 403);

        $data = $request->validate([
            'rating' => ['required', 'integer', 'between:1,5'],
        ]);

        ProductRating::updateOrCreate(
            ['order_item_id' => $item->id],
            [...$data, 'product_id' => $item->product_id, 'user_id' => $request->user()?->id],
        );

        return back();
    }

    public function receipt(string $token): View
    {
        return OrderReceipt::view($this->findByToken($token));
    }

    private function ensureAcceptingOrders(): void
    {
        if (! AppSettings::acceptsOrders()) {
            throw ValidationException::withMessages([
                'closed' => 'Cafe sedang tidak menerima pesanan.',
            ]);
        }
    }

    private function findByToken(string $token): Order
    {
        Order::expireOverdue();

        return Order::with('items')->where('access_token', $token)->firstOrFail();
    }

    private function itemRules(): array
    {
        return [
            'items' => ['required', 'array', 'max:50'],
            'items.*.product_id' => ['required', 'integer'],
            'items.*.variant_id' => ['nullable', 'integer'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:50'],
            'items.*.note' => ['nullable', 'string', 'max:200'],
        ];
    }
}
