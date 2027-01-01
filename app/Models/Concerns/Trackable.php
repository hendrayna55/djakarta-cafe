<?php

namespace App\Models\Concerns;

use App\Models\DataHistory;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Auth;

/**
 * Soft delete, pengisian created_by / updated_by / deleted_by,
 * dan pencatatan setiap perubahan ke tabel data_histories.
 */
trait Trackable
{
    use SoftDeletes;

    public static function bootTrackable(): void
    {
        static::creating(function (Model $model) {
            $model->created_by ??= Auth::id();
        });

        static::created(function (Model $model) {
            $model->recordHistory('created', null, $model->getAttributes());
        });

        static::updating(function (Model $model) {
            if ($model->trackedChanges($model->getDirty()) !== []) {
                $model->updated_by = Auth::id();
            }
        });

        static::updated(function (Model $model) {
            $new = $model->trackedChanges($model->getChanges());

            if ($new === []) {
                return;
            }

            $old = [];

            foreach (array_keys($new) as $column) {
                $old[$column] = $model->getRawOriginal($column);
            }

            $model->recordHistory('updated', $old, $new);
        });

        static::deleting(function (Model $model) {
            $model->deleted_by = Auth::id();
            $model->saveQuietly();
        });

        static::deleted(function (Model $model) {
            $model->recordHistory('deleted', $model->getAttributes(), null);
        });

        static::restoring(function (Model $model) {
            $model->deleted_by = null;
        });

        static::restored(function (Model $model) {
            $model->recordHistory('restored', null, $model->getAttributes());
        });
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by')->withTrashed();
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by')->withTrashed();
    }

    public function deleter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'deleted_by')->withTrashed();
    }

    /** Membuang kolom teknis yang tidak perlu masuk riwayat. */
    protected function trackedChanges(array $attributes): array
    {
        return Arr::except($attributes, [
            'created_at',
            'updated_at',
            'deleted_at',
            'created_by',
            'updated_by',
            'deleted_by',
            'remember_token',
        ]);
    }

    protected function recordHistory(string $action, ?array $old, ?array $new): void
    {
        // Rahasia hanya ditandai berubah, nilainya tidak pernah disimpan
        $mask = function (?array $values) {
            if ($values === null) {
                return null;
            }

            $values = $this->trackedChanges($values);

            $secrets = ['password', 'provider_token', 'provider_refresh_token', 'confirm_code', 'access_token'];

            foreach ($secrets as $secret) {
                if (isset($values[$secret])) {
                    $values[$secret] = '(disembunyikan)';
                }
            }

            return $values;
        };

        DataHistory::create([
            'table_name' => $this->getTable(),
            'record_id' => $this->getKey(),
            'action' => $action,
            'old_values' => $mask($old),
            'new_values' => $mask($new),
            'ip_address' => app()->runningInConsole() ? null : request()->ip(),
            'created_by' => Auth::id(),
        ]);
    }
}
