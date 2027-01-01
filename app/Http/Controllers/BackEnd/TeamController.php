<?php

namespace App\Http\Controllers\BackEnd;

use App\Models\TeamMember;

class TeamController extends ResourceController
{
    protected string $key = 'team';

    protected function resource(?int $id = null): array
    {
        return [
            'model' => TeamMember::class,
            'title' => 'Tim',
            'singular' => 'Anggota tim',
            'description' => 'Orang-orang di balik sajian Djakarta Cafe.',
            'fields' => [
                $this->image(),
                $this->text('name', 'Nama', column: true),
                $this->text('role', 'Posisi', column: true),
                $this->field('note', 'Catatan singkat', 'text', ['nullable', 'string', 'max:255']),
                $this->sortOrder(),
                $this->activeToggle(),
            ],
        ];
    }
}
