<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\Post;
use App\Models\PostCategory;
use App\Models\Product;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\Rule;

class PostController extends ResourceController
{
    protected string $key = 'posts';

    protected function resource(?int $id = null): array
    {
        $categories = PostCategory::orderBy('sort_order')
            ->get()
            ->map(fn (PostCategory $category) => ['value' => $category->id, 'label' => $category->name])
            ->all();

        return [
            'model' => Post::class,
            'with' => ['category'],
            'order' => ['published_at', 'desc'],
            'title' => 'Blog',
            'singular' => 'Artikel',
            'description' => 'Kabar dan cerita dari kafe.',
            'fields' => [
                $this->image(),
                $this->text('title', 'Judul', column: true),
                $this->field(
                    'post_category_id',
                    'Kategori',
                    'select',
                    ['nullable', Rule::exists('post_categories', 'id')->withoutTrashed()],
                    ['options' => $categories, 'column' => true, 'emptyLabel' => Product::NO_CATEGORY],
                ),
                $this->field('author', 'Penulis', 'text', ['nullable', 'string', 'max:100']),
                $this->field('published_at', 'Tanggal terbit', 'date', ['required', 'date'], [
                    'default' => now()->toDateString(),
                    'column' => true,
                ]),
                $this->textarea('excerpt', 'Ringkasan'),
                $this->textarea('content', 'Isi artikel', rows: 10, max: 20000),
                $this->activeToggle('Terbitkan'),
            ],
        ];
    }

    protected function toRow(Model $record): array
    {
        $row = parent::toRow($record);

        if (! $record->category) {
            $row['post_category_id'] = null;
        }

        return $row;
    }
}
