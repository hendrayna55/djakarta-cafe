<?php

use App\Support\TrackingColumns;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('product_ratings', function (Blueprint $table) {
            $table->id();
            // Tanpa foreign key ke produk, sama seperti item order
            $table->unsignedBigInteger('product_id')->index();
            // Satu penilaian untuk satu item yang pernah dipesan
            $table->unsignedBigInteger('order_item_id')->unique();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->unsignedTinyInteger('rating');
            $table->string('review', 500)->nullable();
            TrackingColumns::add($table);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('product_ratings');
    }
};
