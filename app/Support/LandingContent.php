<?php

namespace App\Support;

use App\Models\GalleryItem;
use App\Models\HistoryEvent;
use App\Models\Post;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\ProductVariant;
use App\Models\TeamMember;
use App\Models\Testimonial;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Schema;

/** Menyiapkan konten database dalam bentuk yang dipakai komponen React. */
class LandingContent
{
    /** Kolom pelacakan internal yang tidak dikirim ke halaman publik. */
    private const HIDDEN = ['created_by', 'updated_by', 'deleted_by', 'deleted_at'];

    public static function get(): array
    {
        // Agar website tetap bisa dibuka sebelum migration dijalankan
        if (! Schema::hasTable('product_categories')) {
            return [
                'settings' => AppSettings::values(),
                ...array_fill_keys(['categories', 'menuItems', 'gallery', 'team', 'testimonials', 'histories', 'posts'], []),
            ];
        }

        return [
            'settings' => AppSettings::values(),
            'categories' => self::categories(),
            'menuItems' => self::menuItems(),
            'gallery' => self::visible(GalleryItem::query()),
            'team' => self::visible(TeamMember::query()),
            'testimonials' => self::visible(Testimonial::query()),
            'histories' => self::visible(HistoryEvent::query()),
            'posts' => self::posts(),
        ];
    }

    private static function visible(Builder $query): array
    {
        return $query->where('is_active', true)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn (Model $record) => self::present($record))
            ->all();
    }

    private static function present(Model $record): array
    {
        return [
            ...$record->makeHidden(self::HIDDEN)->attributesToArray(),
            'image' => Uploads::url($record->image),
        ];
    }

    private static function posts(): array
    {
        return Post::with('category')
            ->where('is_active', true)
            ->whereDate('published_at', '<=', today())
            ->latest('published_at')
            ->take(3)
            ->get()
            ->map(fn (Post $post) => [
                ...self::present($post),
                'category' => $post->category?->name ?? Product::NO_CATEGORY,
            ])
            ->all();
    }

    private static function categories(): array
    {
        return ProductCategory::where('is_active', true)
            ->orderBy('id')
            ->get()
            ->map(fn (ProductCategory $category) => [
                'id' => (string) $category->id,
                'label' => $category->name,
                'image' => Uploads::url($category->image),
            ])
            ->all();
    }

    private static function menuItems(): array
    {
        return Product::with(['category', 'variants'])
            ->withAvg('ratings', 'rating')
            ->withCount('ratings')
            ->where('is_active', true)
            // Menu yang kategorinya sudah dihapus tetap tampil
            ->where(fn (Builder $query) => $query
                ->whereDoesntHave('category')
                ->orWhereRelation('category', 'is_active', true))
            ->orderBy('id')
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'featured' => $product->featured,
                'category' => (string) $product->category?->id,
                'label' => $product->category?->name ?? Product::NO_CATEGORY,
                'title' => $product->title,
                'description' => $product->description ?? '',
                'price' => $product->price,
                'stock' => $product->stock,
                'image' => Uploads::url($product->image),
                'variants' => $product->variants
                    ->map(fn (ProductVariant $variant) => [
                        ...$variant->only(['id', 'label', 'price', 'stock']),
                        'description' => $variant->description ?? '',
                    ])
                    ->all(),
                // Rata-rata penilaian pelanggan yang pernah memesan
                'rating' => $product->ratings_count > 0 ? round((float) $product->ratings_avg_rating, 1) : null,
                'ratingCount' => $product->ratings_count,
                'tags' => array_values(array_filter(array_map('trim', explode(',', $product->tags ?? '')))),
            ])
            ->all();
    }
}
