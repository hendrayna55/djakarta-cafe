<?php

use App\Support\TrackingColumns;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('order_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained()->cascadeOnDelete();
            // Tanpa foreign key: riwayat order tetap utuh walau data menu diubah
            $table->unsignedBigInteger('product_id')->index();
            $table->unsignedBigInteger('product_variant_id')->nullable();
            $table->string('product_name');
            $table->string('variant_label')->nullable();
            $table->unsignedInteger('price');
            $table->unsignedInteger('quantity');
            $table->string('note')->nullable();
            TrackingColumns::add($table);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_items');
    }
};
