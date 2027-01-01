<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\ProductVariant;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class ProductController extends ResourceController
{
    protected string $key = 'products';

    protected function resource(?int $id = null): array
    {
        $categories = ProductCategory::orderBy('name')
            ->get()
            ->map(fn (ProductCategory $category) => ['value' => $category->id, 'label' => $category->name])
            ->all();

        return [
            'model' => Product::class,
            'with' => ['category', 'variants'],
            'order' => ['id', 'asc'],
            'title' => 'Data FnB',
            'singular' => 'Menu',
            'description' => 'Makanan dan minuman, lengkap dengan stok, harga, dan variannya.',
            'fields' => [
                $this->text('title', 'Nama menu', column: true),
                $this->field(
                    'product_category_id',
                    'Kategori',
                    'select',
                    ['nullable', Rule::exists('product_categories', 'id')->withoutTrashed()],
                    ['options' => $categories, 'column' => true, 'emptyLabel' => Product::NO_CATEGORY],
                ),
                $this->field('price', 'Harga (¥)', 'number', ['required', 'integer', 'min:0'], ['column' => true]),
                $this->field('stock', 'Stok', 'number', ['nullable', 'integer', 'min:0'], [
                    'default' => 0,
                    'column' => true,
                    // Terkunci dan dihitung dari stok varian bila menu punya varian
                    'sumOf' => 'variants',
                ]),
                $this->textarea('description', 'Deskripsi'),
                $this->image(),
                $this->field('variants', 'Varian', 'variants', ['nullable', 'array', 'max:20']),
                $this->field('tags', 'Tag', 'text', ['nullable', 'string', 'max:255'], [
                    'help' => 'Pisahkan dengan koma.',
                ]),
                $this->field('featured', 'Tampilkan sebagai unggulan', 'checkbox', ['boolean'], ['default' => false]),
                $this->activeToggle(),
            ],
        ];
    }

    protected function toRow(Model $record): array
    {
        $row = parent::toRow($record);

        // Kategorinya sudah dihapus: menu tetap tampil sebagai "Tanpa Kategori"
        if (! $record->category) {
            $row['product_category_id'] = null;
        }

        return $row;
    }

    protected function rules(array $resource, Model $record): array
    {
        return [
            ...parent::rules($resource, $record),
            'variants.*.id' => ['nullable', 'integer'],
            'variants.*.label' => ['required', 'string', 'max:50'],
            'variants.*.price' => ['required', 'integer', 'min:0'],
            'variants.*.stock' => ['required', 'integer', 'min:0'],
            'variants.*.description' => ['nullable', 'string', 'max:500'],
        ];
    }

    protected function prepare(array $data): array
    {
        $data['stock'] ??= 0;

        return $data;
    }

    protected function afterSave(Model $record, array $validated): void
    {
        $existing = $record->variants()->get()->keyBy('id');
        $keptIds = [];

        foreach ($validated['variants'] ?? [] as $input) {
            $variant = $existing->get($input['id'] ?? null) ?? new ProductVariant(['product_id' => $record->id]);

            $variant->fill([
                'label' => $input['label'],
                'price' => $input['price'],
                'stock' => $input['stock'],
                'description' => $input['description'] ?? null,
            ])->save();

            $keptIds[] = $variant->id;
        }

        // Dihapus satu per satu agar tercatat di riwayat
        $existing->except($keptIds)->each->delete();

        $record->syncStock();
    }
}
