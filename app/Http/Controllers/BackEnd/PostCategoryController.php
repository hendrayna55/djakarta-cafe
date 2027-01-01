<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\PostCategory;
use Illuminate\Validation\Rule;

class PostCategoryController extends ResourceController
{
    protected string $key = 'post-categories';

    protected function resource(?int $id = null): array
    {
        $uniqueName = Rule::unique('post_categories', 'name')->ignore($id)->withoutTrashed();

        return [
            'model' => PostCategory::class,
            'title' => 'Kategori Blog',
            'singular' => 'Kategori blog',
            'description' => 'Topik untuk mengelompokkan artikel.',
            'fields' => [
                $this->text('name', 'Nama kategori', [$uniqueName], column: true),
                $this->sortOrder(),
                $this->activeToggle(),
            ],
        ];
    }
}
