<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateProductCategories extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:product-categories';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Product Categories';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            ['id' => 1, 'name' => 'Kopi', 'image' => 'frontend/images/category/1.jpg'],
            ['id' => 2, 'name' => 'Non-Kopi', 'image' => 'frontend/images/category/2.jpg'],
            ['id' => 3, 'name' => 'Teh & Tradisional', 'image' => 'frontend/images/category/3.jpg'],
            ['id' => 4, 'name' => 'Makanan Utama', 'image' => 'frontend/images/category/4.jpg'],
            ['id' => 5, 'name' => 'Camilan', 'image' => 'frontend/images/category/5.jpg'],
            ['id' => 6, 'name' => 'Dessert', 'image' => 'frontend/images/category/6.jpg'],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating product categories...');

        Schema::disableForeignKeyConstraints();
        DB::table('product_categories')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('product_categories')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Product categories migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
