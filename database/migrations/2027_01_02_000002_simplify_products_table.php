<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropColumn([
                'old_price',
                'variant_label',
                'rating',
                'reviews',
                'calories',
                'prep_time',
                'sort_order',
            ]);
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->unsignedInteger('old_price')->nullable();
            $table->string('variant_label')->nullable();
            $table->decimal('rating', 2, 1)->nullable();
            $table->unsignedInteger('reviews')->nullable();
            $table->unsignedInteger('calories')->nullable();
            $table->unsignedInteger('prep_time')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
        });
    }
};
