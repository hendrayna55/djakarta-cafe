<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateGalleryItems extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:gallery-items';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Gallery Items';

    /**
     * Data
     */
    private function datas(): array
    {
        $description = 'Foto sementara, ganti melalui portal.';

        return [
            [
                'id' => 1,
                'title' => 'Sudut Kopi',
                'description' => $description,
                'image' => 'frontend/images/portfolio/work1.jpg',
                'sort_order' => 1,
            ],
            [
                'id' => 2,
                'title' => 'Meja Sore',
                'description' => $description,
                'image' => 'frontend/images/portfolio/work2.jpg',
                'sort_order' => 2,
            ],
            [
                'id' => 3,
                'title' => 'Dapur Kami',
                'description' => $description,
                'image' => 'frontend/images/portfolio/work3.jpg',
                'sort_order' => 3,
            ],
            [
                'id' => 4,
                'title' => 'Teman Ngobrol',
                'description' => $description,
                'image' => 'frontend/images/portfolio/work4.jpg',
                'sort_order' => 4,
            ],
            [
                'id' => 5,
                'title' => 'Sajian Nusantara',
                'description' => $description,
                'image' => 'frontend/images/portfolio/work5.jpg',
                'sort_order' => 5,
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating gallery items...');

        Schema::disableForeignKeyConstraints();
        DB::table('gallery_items')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('gallery_items')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Gallery items migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
