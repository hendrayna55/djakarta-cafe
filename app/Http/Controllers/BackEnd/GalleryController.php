<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\GalleryItem;

class GalleryController extends ResourceController
{
    protected string $key = 'gallery';

    protected function resource(?int $id = null): array
    {
        return [
            'model' => GalleryItem::class,
            'title' => 'Galeri',
            'singular' => 'Foto',
            'description' => 'Foto-foto yang tampil di bagian galeri.',
            'fields' => [
                $this->image(required: true),
                $this->text('title', 'Judul', column: true),
                $this->field('description', 'Keterangan', 'text', ['nullable', 'string', 'max:255'], ['column' => true]),
                $this->sortOrder(),
                $this->activeToggle(),
            ],
        ];
    }
}
