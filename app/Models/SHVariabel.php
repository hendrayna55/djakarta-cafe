<?php

namespace App\Models;

use App\Models\Concerns\Trackable;
use App\Support\RichText;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SHVariabel extends Model
{
    use HasFactory, Trackable;
    
    protected $table = "sh_variabel";
    protected $guarded = ['id'];

    protected static function booted(): void
    {
        // Tipe 1 berisi HTML yang ditampilkan di website, jadi selalu dibersihkan
        static::saving(function (SHVariabel $variable) {
            if ((int) $variable->type === 1 && $variable->isDirty(['type', 'value'])) {
                $variable->value = RichText::clean((string) $variable->value);
            }
        });
    }

    /**
     * Function relation about creator, updater, and deleter data
     */
    public function creator(){
        return $this->belongsTo(User::class, 'created_by')->withTrashed();
    }

    public function updater(){
        return $this->belongsTo(User::class, 'updated_by')->withTrashed();
    }

    public function deleter(){
        return $this->belongsTo(User::class, 'deleted_by')->withTrashed();
    }
}
