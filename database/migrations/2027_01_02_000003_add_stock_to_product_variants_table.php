<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('product_variants', function (Blueprint $table) {
            $table->text('description')->nullable();
            $table->unsignedInteger('stock')->default(0);
            $table->dropColumn('sort_order');
        });

        // Stok menu dibagi rata ke variannya agar tidak mendadak habis
        DB::table('product_variants')
            ->whereNull('deleted_at')
            ->get()
            ->groupBy('product_id')
            ->each(function ($variants, $productId) {
                $stock = (int) DB::table('products')->where('id', $productId)->value('stock');
                $count = $variants->count();

                foreach ($variants->values() as $index => $variant) {
                    DB::table('product_variants')->where('id', $variant->id)->update([
                        'stock' => intdiv($stock, $count) + ($index < $stock % $count ? 1 : 0),
                    ]);
                }
            });
    }

    public function down(): void
    {
        Schema::table('product_variants', function (Blueprint $table) {
            $table->dropColumn(['description', 'stock']);
            $table->unsignedInteger('sort_order')->default(0);
        });
    }
};
