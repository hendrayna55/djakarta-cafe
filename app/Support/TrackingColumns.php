<?php

namespace App\Support;

use Illuminate\Database\Schema\Blueprint;

/** Kolom soft delete dan pelacak user yang dipakai semua tabel. */
class TrackingColumns
{
    private const USER_COLUMNS = ['created_by', 'updated_by', 'deleted_by'];

    public static function add(Blueprint $table, bool $timestamps = true): void
    {
        if ($timestamps) {
            $table->timestamps();
        }

        $table->softDeletes();

        foreach (self::USER_COLUMNS as $column) {
            $table->foreignId($column)->nullable()->constrained('users')->nullOnDelete();
        }
    }

    public static function drop(Blueprint $table): void
    {
        foreach (self::USER_COLUMNS as $column) {
            $table->dropConstrainedForeignId($column);
        }

        $table->dropSoftDeletes();
    }
}
