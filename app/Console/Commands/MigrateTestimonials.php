<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateTestimonials extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:testimonials';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Testimonials';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            [
                'id' => 1,
                'name' => 'Pelanggan A',
                'role' => 'Data contoh',
                'content' => 'Kopi susu gula arennya mengingatkan saya pada sore di Jakarta.',
                'rating' => 5,
                'image' => 'frontend/images/testimonial/1.jpg',
                'sort_order' => 1,
            ],
            [
                'id' => 2,
                'name' => 'Pelanggan B',
                'role' => 'Data contoh',
                'content' => 'Tempatnya nyaman untuk mengobrol lama ditemani teh dan pisang goreng.',
                'rating' => 5,
                'image' => 'frontend/images/testimonial/2.jpg',
                'sort_order' => 2,
            ],
            [
                'id' => 3,
                'name' => 'Pelanggan C',
                'role' => 'Data contoh',
                'content' => 'Sotonya hangat dan bumbunya terasa seperti masakan rumah.',
                'rating' => 4,
                'image' => 'frontend/images/testimonial/3.jpg',
                'sort_order' => 3,
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating testimonials...');

        Schema::disableForeignKeyConstraints();
        DB::table('testimonials')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('testimonials')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Testimonials migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
