<?php

use App\Support\TrackingColumns;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            // Nomor 1-4 digit; boleh terpakai ulang setelah order selesai atau hangus
            $table->string('code', 4)->index();
            $table->string('status', 20)->index();
            $table->string('type', 20);
            $table->string('table_number', 10)->nullable();
            $table->string('customer_name');
            $table->string('customer_phone', 20)->nullable();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->unsignedInteger('total');
            $table->timestamp('expires_at')->nullable();
            $table->timestamp('verified_at')->nullable();
            TrackingColumns::add($table);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
