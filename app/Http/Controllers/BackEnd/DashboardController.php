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
use App\Support\AppSettings;
use App\Support\Uploads;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        Order::expireOverdue();

        return Inertia::render('Portal/Dashboard', [
            'pendingOrders' => Order::where('status', Order::WAITING)->count(),
            'stats' => [
                'products' => Product::count(),
                'product-categories' => ProductCategory::count(),
                'gallery' => GalleryItem::count(),
                'team' => TeamMember::count(),
                'testimonials' => Testimonial::count(),
                'posts' => Post::count(),
            ],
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
            'isOpen' => AppSettings::values()['status_open'] === '1',
        ]);
    }

    public function updateStatus(Request $request): RedirectResponse
    {
        $data = $request->validate(['is_open' => ['required', 'boolean']]);

        AppSettings::save('status_open', $data['is_open'] ? '1' : '0', $request->user()->id);

        return back();
    }
}
