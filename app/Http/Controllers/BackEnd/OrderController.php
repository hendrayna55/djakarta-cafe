<?php

namespace App\Http\Controllers\BackEnd;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Support\OrderFlow;
use App\Support\OrderMailer;
use App\Support\OrderReceipt;
use Illuminate\Contracts\View\View;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    private const VIEWS = ['waiting', 'processing', 'done', 'history', 'expired'];

    public function index(Request $request): Response
    {
        Order::expireOverdue();

        $view = in_array($request->query('view'), self::VIEWS, true) ? $request->query('view') : 'waiting';
        $check = substr(preg_replace('/\D/', '', (string) $request->query('check')), 0, 4);
        $search = substr(preg_replace('/\D/', '', (string) $request->query('search')), 0, 14);

        // Pencarian kode order mencakup semua status, tidak terbatas pada tab aktif
        $orders = ($search === '' ? $this->viewQuery($view) : Order::where('code', 'like', "%{$search}%"))
            ->with('items')
            ->latest('id')
            ->take(100)
            ->get()
            ->map(fn (Order $order) => $this->present($order));

        $checked = $check === ''
            ? null
            : Order::with('items')->where('status', Order::WAITING)->where('confirm_code', $check)->first();

        return Inertia::render('Portal/Orders', [
            'orders' => $orders,
            'view' => $view,
            'counts' => collect(self::VIEWS)
                ->mapWithKeys(fn (string $name) => [$name => $this->viewQuery($name)->count()]),
            'check' => $check,
            'search' => $search,
            'checked' => $checked ? $this->present($checked) : null,
            'paymentMethods' => Order::PAYMENT_METHODS,
        ]);
    }

    public function confirm(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate(['confirm_code' => ['required', 'digits_between:1,4']]);

        OrderFlow::confirm($order, (string) (int) $data['confirm_code']);

        return redirect()->route('portal.orders.index', ['view' => 'processing']);
    }

    public function updateItem(Request $request, Order $order, OrderItem $item): RedirectResponse
    {
        $data = $request->validate(['quantity' => ['required', 'integer', 'between:0,50']]);

        OrderFlow::updateItem($order, $item, (int) $data['quantity']);

        return back();
    }

    public function completeItem(Order $order, OrderItem $item): RedirectResponse
    {
        OrderFlow::completeItem($order, $item);

        return back();
    }

    public function pay(Request $request, Order $order): RedirectResponse
    {
        $data = $request->validate([
            'payment_method' => ['required', Rule::in(array_keys(Order::PAYMENT_METHODS))],
        ]);

        OrderMailer::receipt(OrderFlow::pay($order, $data['payment_method']));

        return back();
    }

    public function cancel(Order $order): RedirectResponse
    {
        OrderFlow::cancel($order);

        return back();
    }

    public function receipt(Order $order): View
    {
        return OrderReceipt::view($order->load('items'));
    }

    private function viewQuery(string $view): Builder
    {
        return match ($view) {
            'waiting' => Order::query()->where('status', Order::WAITING),
            'processing' => Order::query()->where('status', Order::PROCESSING),
            'done' => Order::query()->where('status', Order::DONE)->where('payment_status', Order::UNPAID),
            'history' => Order::query()->where('payment_status', Order::PAID),
            'expired' => Order::query()->whereIn('status', [Order::EXPIRED, Order::CANCELLED]),
        };
    }

    private function present(Order $order): array
    {
        return [...$order->toSummary(), 'isCancellable' => $order->isCancellable()];
    }
}
