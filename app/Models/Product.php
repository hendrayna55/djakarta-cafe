<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    use Trackable;

    public const NO_CATEGORY = 'Tanpa Kategori';

    protected $guarded = ['id'];

    protected $casts = [
        'price' => 'integer',
        'stock' => 'integer',
        'featured' => 'boolean',
        'is_active' => 'boolean',
    ];

    /** Bernilai null jika kategorinya sudah dihapus. */
    public function category(): BelongsTo
    {
        return $this->belongsTo(ProductCategory::class, 'product_category_id');
    }

    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class)->orderBy('id');
    }

    public function ratings(): HasMany
    {
        return $this->hasMany(ProductRating::class);
    }

    /** Stok menu bervarian selalu sama dengan jumlah stok variannya. */
    public function syncStock(): void
    {
        if ($this->variants()->exists()) {
            $this->update(['stock' => (int) $this->variants()->sum('stock')]);
        }
    }
}
