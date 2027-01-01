<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;

/**
 * Semua path gambar disimpan relatif terhadap folder public/website-resource.
 */
class Uploads
{
    private const PREFIX = 'uploads/';

    public const RULES = ['image', 'mimes:jpg,jpeg,png,webp', 'max:2048'];

    public static function store(UploadedFile $file, string $folder): string
    {
        return self::PREFIX.$file->store($folder, 'website');
    }

    public static function url(?string $path): ?string
    {
        return $path ? '/website-resource/'.$path : null;
    }
}
