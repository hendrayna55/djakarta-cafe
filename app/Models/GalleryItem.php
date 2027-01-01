<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use Illuminate\Database\Eloquent\Model;

class GalleryItem extends Model
{
    use Trackable;

    protected $guarded = ['id'];

    protected $casts = ['is_active' => 'boolean'];
}
