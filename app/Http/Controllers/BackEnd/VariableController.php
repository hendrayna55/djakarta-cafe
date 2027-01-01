<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\SHVariabel;
use Illuminate\Validation\Rule;

class VariableController extends ResourceController
{
    protected string $key = 'variables';

    protected function resource(?int $id = null): array
    {
        $uniqueCode = Rule::unique('sh_variabel', 'code')->ignore($id)->withoutTrashed();

        return [
            'model' => SHVariabel::class,
            'order' => ['code', 'asc'],
            'title' => 'Variabel',
            'singular' => 'Variabel',
            'description' => 'Variabel sistem. Nilainya dapat dibaca publik, jangan simpan data rahasia.',
            'fields' => [
                $this->text('name', 'Nama', column: true),
                $this->field('code', 'Kode', 'text', ['required', 'string', 'max:100', 'regex:/^[a-z0-9_]+$/', $uniqueCode], [
                    'column' => true,
                    'help' => 'Huruf kecil, angka, dan garis bawah.',
                ]),
                $this->field('type', 'Tipe', 'select', ['required', 'in:1,2'], [
                    'options' => [
                        ['value' => 2, 'label' => 'Tipe 2 - Teks biasa'],
                        ['value' => 1, 'label' => 'Tipe 1 - Teks berformat'],
                    ],
                    'default' => 2,
                ]),
                // Bentuk isian "Nilai" mengikuti tipe yang dipilih
                $this->field('value', 'Nilai', 'text', ['nullable', 'string', 'max:20000'], [
                    'column' => true,
                    'typeFrom' => 'type',
                    'types' => [1 => 'richtext', 2 => 'text'],
                ]),
                $this->textarea('note', 'Catatan', rows: 2),
            ],
        ];
    }

    protected function prepare(array $data): array
    {
        $data['value'] ??= '';

        return $data;
    }
}
