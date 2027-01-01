<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use Illuminate\Database\Eloquent\Model;

class ProductRating extends Model
{
    use Trackable;

    protected $guarded = ['id'];

    protected $casts = ['rating' => 'integer'];
}
