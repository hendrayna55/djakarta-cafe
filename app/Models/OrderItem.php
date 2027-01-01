<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OrderItem extends Model
{
    use Trackable;

    public const PENDING = 'pending';

    public const DONE = 'done';

    protected $table = 'td_orders';

    protected $guarded = ['id'];

    protected $casts = ['price' => 'integer', 'quantity' => 'integer', 'done_at' => 'datetime'];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_id');
    }
}
