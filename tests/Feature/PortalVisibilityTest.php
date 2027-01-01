<?php

use App\Models\Order;
use App\Models\User;
use Inertia\Testing\AssertableInertia;

test('portal menus follow the role visibility rules', function (int $role) {
    $this->actingAs(User::factory()->create(['role' => $role]));

    // Nilai: role paling rendah yang boleh membuka halaman
    $pages = [
        'index' => 4,
        'profile.edit' => 4,
        'settings.account' => 4,
        'orders.index' => 3,
        'product-categories.index' => 3,
        'products.index' => 3,
        'gallery.index' => 3,
        'team.index' => 3,
        'testimonials.index' => 3,
        'histories.index' => 3,
        'post-categories.index' => 3,
        'posts.index' => 3,
        'data-histories.index' => 2,
        'settings.application' => 2,
        'variables.index' => 1,
    ];

    foreach ($pages as $page => $maxRole) {
        expect($this->get(route("portal.$page"))->status())
            ->toBe($role <= $maxRole ? 200 : 403, "role $role, halaman $page");
    }

    $this->get(route('portal.index'))->assertInertia(fn (AssertableInertia $page) => $page
        ->where('isOpen', fn ($value) => ($value !== null) === ($role <= 2))
        ->where('stats', fn ($value) => ($value !== null) === ($role <= 3))
        ->where('pendingOrders', fn ($value) => ($value !== null) === ($role <= 3)));

    if ($role > 2) {
        $this->patch(route('portal.status'), ['is_open' => false])->assertForbidden();
    }
})->with([1, 2, 3, 4]);

test('orders can be searched by code across every status', function () {
    $this->actingAs(User::factory()->create(['role' => 3]));

    foreach (['20270101101500' => Order::WAITING, '20270101113045' => Order::CANCELLED] as $code => $status) {
        Order::create([
            'code' => $code,
            'status' => $status,
            'type' => 'dine_in',
            'customer_name' => 'Budi',
            'customer_email' => 'budi@example.com',
            'total' => 500,
            'payment_status' => Order::UNPAID,
            'confirm_code' => '1234',
            'access_token' => "token$code",
            'expires_at' => now()->addHour(),
        ]);
    }

    $this->get(route('portal.orders.index', ['view' => 'waiting', 'search' => '113045']))
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('orders', 1)
            ->where('orders.0.code', '20270101113045'));

    $this->get(route('portal.orders.index', ['search' => '999999']))
        ->assertInertia(fn (AssertableInertia $page) => $page->has('orders', 0));
});
