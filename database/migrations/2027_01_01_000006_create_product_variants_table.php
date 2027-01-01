<?php

use App\Support\TrackingColumns;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_variants', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->cascadeOnDelete();
            $table->string('label');
            $table->unsignedInteger('price');
            $table->unsignedInteger('sort_order')->default(0);
            TrackingColumns::add($table);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_variants');
    }
};
