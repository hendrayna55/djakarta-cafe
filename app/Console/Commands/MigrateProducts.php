<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateProducts extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:products';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Products';

    /**
     * Data
     *
     * Stok menu bervarian adalah jumlah stok variannya (lihat migrate:product-variants).
     */
    private function datas(): array
    {
        return [
            // Kopi
            [
                'id' => 1,
                'product_category_id' => 1,
                'title' => 'Kopi Susu Gula Aren',
                'description' => 'Espresso, susu segar, dan manisnya gula aren asli.',
                'price' => 550,
                'stock' => 50,
                'image' => 'frontend/images/menu/1.jpg',
                'featured' => true,
                'tags' => 'Favorit, Gula Aren',
            ],
            [
                'id' => 2,
                'product_category_id' => 1,
                'title' => 'Kopi Tubruk',
                'description' => 'Kopi Nusantara yang diseduh langsung, pekat dan harum.',
                'price' => 400,
                'stock' => 40,
                'image' => 'frontend/images/category/1.jpg',
                'featured' => false,
                'tags' => 'Tradisional',
            ],
            [
                'id' => 3,
                'product_category_id' => 1,
                'title' => 'Vanilla Latte',
                'description' => 'Latte lembut dengan aroma vanila.',
                'price' => 580,
                'stock' => 40,
                'image' => 'frontend/images/menu/2.jpg',
                'featured' => false,
                'tags' => 'Espresso, Susu',
            ],

            // Non-Kopi
            [
                'id' => 4,
                'product_category_id' => 2,
                'title' => 'Cokelat Klasik',
                'description' => 'Cokelat kental dengan susu, cocok dinikmati kapan saja.',
                'price' => 520,
                'stock' => 30,
                'image' => 'frontend/images/menu/3.jpg',
                'featured' => false,
                'tags' => 'Cokelat',
            ],
            [
                'id' => 5,
                'product_category_id' => 2,
                'title' => 'Es Alpukat',
                'description' => 'Alpukat lembut dengan susu dan cokelat.',
                'price' => 620,
                'stock' => 20,
                'image' => 'frontend/images/category/2.jpg',
                'featured' => false,
                'tags' => 'Segar',
            ],

            // Teh & Tradisional
            [
                'id' => 6,
                'product_category_id' => 3,
                'title' => 'Es Teh Manis',
                'description' => 'Teh melati seduh dengan es, teman setia segala hidangan.',
                'price' => 300,
                'stock' => 80,
                'image' => 'frontend/images/category/3.jpg',
                'featured' => false,
                'tags' => 'Segar',
            ],
            [
                'id' => 7,
                'product_category_id' => 3,
                'title' => 'Teh Tarik',
                'description' => 'Teh susu berbusa yang ditarik hingga halus.',
                'price' => 450,
                'stock' => 40,
                'image' => 'frontend/images/menu/4.jpg',
                'featured' => false,
                'tags' => 'Susu',
            ],
            [
                'id' => 8,
                'product_category_id' => 3,
                'title' => 'Wedang Jahe',
                'description' => 'Minuman jahe hangat dengan gula merah dan serai.',
                'price' => 420,
                'stock' => 30,
                'image' => 'frontend/images/menu/5.jpg',
                'featured' => false,
                'tags' => 'Hangat, Rempah',
            ],

            // Makanan Utama
            [
                'id' => 9,
                'product_category_id' => 4,
                'title' => 'Nasi Goreng Kampung',
                'description' => 'Nasi goreng bumbu rumahan dengan telur dan acar.',
                'price' => 950,
                'stock' => 25,
                'image' => 'frontend/images/menu/6.jpg',
                'featured' => true,
                'tags' => 'Khas Indonesia',
            ],
            [
                'id' => 10,
                'product_category_id' => 4,
                'title' => 'Mie Goreng Jawa',
                'description' => 'Mie goreng dengan sayuran segar dan bumbu Jawa.',
                'price' => 900,
                'stock' => 25,
                'image' => 'frontend/images/menu/2.jpg',
                'featured' => false,
                'tags' => 'Khas Indonesia',
            ],
            [
                'id' => 11,
                'product_category_id' => 4,
                'title' => 'Soto Ayam',
                'description' => 'Kuah kuning hangat dengan suwiran ayam, soun, dan nasi.',
                'price' => 980,
                'stock' => 15,
                'image' => 'frontend/images/menu/3.jpg',
                'featured' => false,
                'tags' => 'Berkuah, Hangat',
            ],

            // Camilan
            [
                'id' => 12,
                'product_category_id' => 5,
                'title' => 'Pisang Goreng',
                'description' => 'Pisang matang berbalut adonan renyah.',
                'price' => 450,
                'stock' => 30,
                'image' => 'frontend/images/category/5.jpg',
                'featured' => true,
                'tags' => 'Manis',
            ],
            [
                'id' => 13,
                'product_category_id' => 5,
                'title' => 'Roti Bakar',
                'description' => 'Roti panggang bermentega dengan isian pilihan.',
                'price' => 500,
                'stock' => 25,
                'image' => 'frontend/images/category/4.jpg',
                'featured' => false,
                'tags' => 'Sarapan',
            ],
            [
                'id' => 14,
                'product_category_id' => 5,
                'title' => 'Singkong Goreng',
                'description' => 'Singkong empuk di dalam, renyah di luar.',
                'price' => 420,
                'stock' => 20,
                'image' => 'frontend/images/menu/4.jpg',
                'featured' => false,
                'tags' => 'Tradisional',
            ],

            // Dessert
            [
                'id' => 15,
                'product_category_id' => 6,
                'title' => 'Es Cendol',
                'description' => 'Cendol pandan, santan, dan gula merah.',
                'price' => 550,
                'stock' => 25,
                'image' => 'frontend/images/category/6.jpg',
                'featured' => false,
                'tags' => 'Segar, Tradisional',
            ],
            [
                'id' => 16,
                'product_category_id' => 6,
                'title' => 'Klepon',
                'description' => 'Bola ketan pandan berisi gula merah dengan kelapa parut.',
                'price' => 400,
                'stock' => 20,
                'image' => 'frontend/images/menu/5.jpg',
                'featured' => false,
                'tags' => 'Jajanan Pasar',
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating products...');

        Schema::disableForeignKeyConstraints();
        DB::table('products')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('products')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Products migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
