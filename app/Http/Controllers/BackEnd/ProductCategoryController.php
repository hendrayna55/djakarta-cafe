<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\ProductCategory;
use Illuminate\Validation\Rule;

class ProductCategoryController extends ResourceController
{
    protected string $key = 'product-categories';

    protected function resource(?int $id = null): array
    {
        $uniqueName = Rule::unique('product_categories', 'name')->ignore($id)->withoutTrashed();

        return [
            'model' => ProductCategory::class,
            'title' => 'Kategori FnB',
            'singular' => 'Kategori',
            'description' => 'Kelompok menu yang tampil di landing page dan halaman order.',
            'order' => ['id', 'asc'],
            'fields' => [
                $this->text('name', 'Nama kategori', [$uniqueName], column: true),
                $this->image(),
                $this->activeToggle(),
            ],
        ];
    }
}
