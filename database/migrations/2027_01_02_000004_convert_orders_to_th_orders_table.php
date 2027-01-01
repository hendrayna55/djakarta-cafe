<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

return new class extends Migration
{
    private const STATUSES = [
        'pending' => 'waiting',
        'verified' => 'processing',
        'served' => 'done',
    ];

    public function up(): void
    {
        Schema::rename('orders', 'th_orders');

        Schema::table('th_orders', function (Blueprint $table) {
            // Nomor order kini berformat yyyymmddhhiiss
            $table->string('code', 14)->change();
            $table->string('confirm_code', 4)->nullable()->index();
            // Token acak untuk link lacak pesanan karena nomor order mudah ditebak
            $table->string('access_token', 40)->nullable()->unique();
            $table->string('customer_email')->nullable();
            $table->string('payment_status', 10)->default('unpaid')->index();
            $table->string('payment_method', 20)->nullable();
            $table->timestamp('completed_at')->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->dropColumn(['table_number', 'customer_phone']);
        });

        DB::table('th_orders')->orderBy('id')->each(function (object $order) {
            DB::table('th_orders')->where('id', $order->id)->update([
                'confirm_code' => $order->code,
                // Detik yang sama dibedakan dengan menambah id
                'code' => Carbon::parse($order->created_at)->addSeconds($order->id % 60)->format('YmdHis'),
                'access_token' => Str::random(40),
                'status' => self::STATUSES[$order->status] ?? $order->status,
            ]);
        });

        DB::table('data_histories')->where('table_name', 'orders')->update(['table_name' => 'th_orders']);
    }

    public function down(): void
    {
        DB::table('data_histories')->where('table_name', 'th_orders')->update(['table_name' => 'orders']);

        Schema::table('th_orders', function (Blueprint $table) {
            $table->dropUnique(['access_token']);
            $table->dropIndex(['confirm_code']);
            $table->dropIndex(['payment_status']);
            $table->dropColumn([
                'confirm_code',
                'access_token',
                'customer_email',
                'payment_status',
                'payment_method',
                'completed_at',
                'paid_at',
            ]);
            $table->string('table_number', 10)->nullable();
            $table->string('customer_phone', 20)->nullable();
        });

        Schema::rename('th_orders', 'orders');
    }
};
