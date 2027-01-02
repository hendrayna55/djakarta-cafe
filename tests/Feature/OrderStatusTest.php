<?php

use App\Models\Order;
use App\Models\User;
use App\Support\AppSettings;
use Inertia\Testing\AssertableInertia;

test('orders are only accepted while the cafe is open and taking orders', function (
    string $open,
    string $order,
) {
    $user = User::factory()->create(['role' => 1]);
    AppSettings::save('status_open', $open, $user->id);
    AppSettings::save('status_order', $order, $user->id);
    $accepting = $open === '1' && $order === '1';

    $existing = Order::create([
        'code' => '20270101101500',
        'status' => Order::WAITING,
        'type' => 'dine_in',
        'customer_name' => 'Budi',
        'total' => 500,
        'payment_status' => Order::UNPAID,
        'confirm_code' => '1234',
        'access_token' => 'tokenbudi',
        'expires_at' => now()->addHour(),
    ]);

    foreach ([route('order.index'), route('order.add', 'tokenbudi')] as $url) {
        $this->get($url)->assertOk()->assertInertia(fn (AssertableInertia $page) => $page
            ->where('acceptingOrders', $accepting));
    }

    foreach ([route('order.store'), route('order.items.store', $existing->access_token)] as $url) {
        $response = $this->post($url, []);

        $accepting
            ? $response->assertSessionDoesntHaveErrors('closed')
            : $response->assertSessionHasErrors('closed');
    }
})->with(['1', '0'])->with(['1', '0']);

test('staff and above can change the order status', function (int $role) {
    $this->actingAs(User::factory()->create(['role' => $role]));

    $response = $this->patch(route('portal.order-status'), ['accepts_orders' => false]);

    $role <= 3 ? $response->assertRedirect() : $response->assertForbidden();
    expect(AppSettings::values()['status_order'])->toBe($role <= 3 ? '0' : '1');

    $this->get(route('portal.index'))->assertInertia(fn (AssertableInertia $page) => $page
        ->where('orderStatus', fn ($value) => ($value !== null) === ($role <= 3)));
})->with([1, 2, 3, 4]);
