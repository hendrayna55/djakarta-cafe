<?php

namespace App\Http\Controllers\BackEnd;

use App\Http\Controllers\Controller;
use App\Models\GalleryItem;
use App\Models\Order;
use App\Models\Post;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\TeamMember;
use App\Models\Testimonial;
use App\Models\User;
use App\Support\AppSettings;
use App\Support\Uploads;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        Order::expireOverdue();

        $user = $request->user();
        $isStaff = $user->hasAccess(User::ROLE_STAFF);
        $settings = AppSettings::values();

        // null berarti bagian tersebut tidak boleh dilihat oleh role ini
        return Inertia::render('Portal/Dashboard', [
            'pendingOrders' => $isStaff ? Order::where('status', Order::WAITING)->count() : null,
            'stats' => $isStaff ? [
                'products' => Product::count(),
                'product-categories' => ProductCategory::count(),
                'gallery' => GalleryItem::count(),
                'team' => TeamMember::count(),
                'testimonials' => Testimonial::count(),
                'posts' => Post::count(),
            ] : null,
            'categories' => ProductCategory::withCount('products')
                ->orderBy('id')
                ->get(['id', 'name']),
            'latestProducts' => Product::latest()
                ->take(5)
                ->get()
                ->map(fn (Product $product) => [
                    'id' => $product->id,
                    'title' => $product->title,
                    'price' => $product->price,
                    'image' => Uploads::url($product->image),
                ]),
            'isOpen' => $user->hasAccess(User::ROLE_ADMIN)
                ? $settings['status_open'] === '1'
                : null,
            'orderStatus' => $isStaff
                ? [
                    'enabled' => $settings['status_order'] === '1',
                    'cafeOpen' => $settings['status_open'] === '1',
                ]
                : null,
        ]);
    }

    public function updateOrderStatus(Request $request): RedirectResponse
    {
        $data = $request->validate(['accepts_orders' => ['required', 'boolean']]);

        AppSettings::save('status_order', $data['accepts_orders'] ? '1' : '0', $request->user()->id);

        return back();
    }

    public function updateStatus(Request $request): RedirectResponse
    {
        $data = $request->validate(['is_open' => ['required', 'boolean']]);

        AppSettings::save('status_open', $data['is_open'] ? '1' : '0', $request->user()->id);

        return back();
    }
}
