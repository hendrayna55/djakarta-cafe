<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\Testimonial;

class TestimonialController extends ResourceController
{
    protected string $key = 'testimonials';

    protected function resource(?int $id = null): array
    {
        return [
            'model' => Testimonial::class,
            'title' => 'Testimoni',
            'singular' => 'Testimoni',
            'description' => 'Kesan pengunjung yang tampil di landing page.',
            'fields' => [
                $this->image(),
                $this->text('name', 'Nama', column: true),
                $this->field('role', 'Keterangan', 'text', ['nullable', 'string', 'max:255']),
                $this->textarea('content', 'Isi testimoni', required: true, column: true),
                $this->field('rating', 'Rating (1-5)', 'number', ['required', 'integer', 'between:1,5'], [
                    'default' => 5,
                    'column' => true,
                ]),
                $this->sortOrder(),
                $this->activeToggle(),
            ],
        ];
    }
}
