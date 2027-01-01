<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::rename('order_items', 'td_orders');

        Schema::table('td_orders', function (Blueprint $table) {
            $table->string('status', 10)->default('pending');
            $table->timestamp('done_at')->nullable();
        });

        DB::table('td_orders')
            ->whereIn('order_id', DB::table('th_orders')->where('status', 'done')->select('id'))
            ->update(['status' => 'done']);

        DB::table('data_histories')->where('table_name', 'order_items')->update(['table_name' => 'td_orders']);
    }

    public function down(): void
    {
        DB::table('data_histories')->where('table_name', 'td_orders')->update(['table_name' => 'order_items']);

        Schema::table('td_orders', function (Blueprint $table) {
            $table->dropColumn(['status', 'done_at']);
        });

        Schema::rename('td_orders', 'order_items');
    }
};
