<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateProductVariants extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:product-variants';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Product Variants';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            // Kopi Susu Gula Aren
            ['id' => 1, 'product_id' => 1, 'label' => 'Panas', 'description' => 'Disajikan hangat', 'price' => 550, 'stock' => 25],
            ['id' => 2, 'product_id' => 1, 'label' => 'Dingin', 'description' => 'Dengan es batu', 'price' => 600, 'stock' => 25],

            // Vanilla Latte
            ['id' => 3, 'product_id' => 3, 'label' => 'Panas', 'description' => 'Disajikan hangat', 'price' => 580, 'stock' => 20],
            ['id' => 4, 'product_id' => 3, 'label' => 'Dingin', 'description' => 'Dengan es batu', 'price' => 630, 'stock' => 20],

            // Cokelat Klasik
            ['id' => 5, 'product_id' => 4, 'label' => 'Panas', 'description' => 'Disajikan hangat', 'price' => 520, 'stock' => 15],
            ['id' => 6, 'product_id' => 4, 'label' => 'Dingin', 'description' => 'Dengan es batu', 'price' => 570, 'stock' => 15],

            // Teh Tarik
            ['id' => 7, 'product_id' => 7, 'label' => 'Panas', 'description' => 'Disajikan hangat', 'price' => 450, 'stock' => 20],
            ['id' => 8, 'product_id' => 7, 'label' => 'Dingin', 'description' => 'Dengan es batu', 'price' => 500, 'stock' => 20],

            // Nasi Goreng Kampung
            ['id' => 9, 'product_id' => 9, 'label' => 'Reguler', 'description' => 'Porsi standar', 'price' => 950, 'stock' => 15],
            ['id' => 10, 'product_id' => 9, 'label' => 'Besar', 'description' => 'Porsi lebih banyak', 'price' => 1150, 'stock' => 10],

            // Mie Goreng Jawa
            ['id' => 11, 'product_id' => 10, 'label' => 'Reguler', 'description' => 'Porsi standar', 'price' => 900, 'stock' => 15],
            ['id' => 12, 'product_id' => 10, 'label' => 'Besar', 'description' => 'Porsi lebih banyak', 'price' => 1100, 'stock' => 10],

            // Pisang Goreng
            ['id' => 13, 'product_id' => 12, 'label' => 'Original', 'description' => 'Tanpa topping', 'price' => 450, 'stock' => 15],
            ['id' => 14, 'product_id' => 12, 'label' => 'Cokelat Keju', 'description' => 'Taburan cokelat dan keju parut', 'price' => 550, 'stock' => 15],

            // Roti Bakar
            ['id' => 15, 'product_id' => 13, 'label' => 'Cokelat', 'description' => 'Isian cokelat', 'price' => 500, 'stock' => 10],
            ['id' => 16, 'product_id' => 13, 'label' => 'Keju', 'description' => 'Isian keju', 'price' => 550, 'stock' => 8],
            ['id' => 17, 'product_id' => 13, 'label' => 'Srikaya', 'description' => 'Selai srikaya', 'price' => 500, 'stock' => 7],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating product variants...');

        Schema::disableForeignKeyConstraints();
        DB::table('product_variants')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('product_variants')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            $this->syncProductStock();

            DB::commit();
            $this->info('Product variants migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }

    /** Stok menu bervarian = jumlah stok seluruh variannya. */
    private function syncProductStock(): void
    {
        $totals = collect($this->datas())
            ->groupBy('product_id')
            ->map(fn ($variants) => $variants->sum('stock'));

        foreach ($totals as $productId => $stock) {
            DB::table('products')->where('id', $productId)->update(['stock' => $stock]);
        }
    }
}
