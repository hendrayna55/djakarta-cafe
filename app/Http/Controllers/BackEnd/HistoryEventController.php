<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\HistoryEvent;

class HistoryEventController extends ResourceController
{
    protected string $key = 'histories';

    protected function resource(?int $id = null): array
    {
        return [
            'model' => HistoryEvent::class,
            'title' => 'Sejarah',
            'singular' => 'Cerita',
            'description' => 'Linimasa perjalanan kafe, diurutkan berdasarkan urutan tampil.',
            'fields' => [
                $this->text('label', 'Penanda (tahun atau nomor)', column: true),
                $this->text('title', 'Judul', column: true),
                $this->textarea('description', 'Cerita', required: true),
                $this->sortOrder(),
                $this->activeToggle(),
            ],
        ];
    }
}
