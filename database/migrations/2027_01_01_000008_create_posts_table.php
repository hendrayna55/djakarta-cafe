<?php

use App\Support\TrackingColumns;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('post_category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('title');
            $table->text('excerpt')->nullable();
            $table->longText('content')->nullable();
            $table->string('author')->nullable();
            $table->date('published_at');
            $table->string('image')->nullable();
            $table->boolean('is_active')->default(true);
            TrackingColumns::add($table);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('posts');
    }
};
