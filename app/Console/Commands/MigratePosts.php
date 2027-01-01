<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigratePosts extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:posts';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Posts';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            [
                'id' => 1,
                'post_category_id' => 1,
                'title' => 'Gula Aren dalam Segelas Kopi Susu',
                'excerpt' => 'Kenapa gula aren menjadi pasangan favorit kopi susu di Indonesia.',
                'content' => 'Gula aren memberi rasa manis yang hangat dengan aroma karamel alami.',
                'author' => 'Tim Djakarta Cafe',
                'published_at' => '2026-01-10',
                'image' => 'frontend/images/blog/1.jpg',
            ],
            [
                'id' => 2,
                'post_category_id' => 2,
                'title' => 'Sore yang Santai Seperti di Rumah',
                'excerpt' => 'Teh hangat, camilan, dan obrolan panjang dalam bahasa Indonesia.',
                'content' => 'Kami ingin setiap tamu merasa pulang, walau sedang berada di Osaka.',
                'author' => 'Tim Djakarta Cafe',
                'published_at' => '2026-02-14',
                'image' => 'frontend/images/blog/2.jpg',
            ],
            [
                'id' => 3,
                'post_category_id' => 3,
                'title' => 'Jajanan Pasar di Meja Kafe',
                'excerpt' => 'Klepon dan cendol untuk mengobati rindu kampung halaman.',
                'content' => 'Jajanan pasar kami sajikan segar, cocok ditemani kopi atau teh.',
                'author' => 'Tim Djakarta Cafe',
                'published_at' => '2026-03-20',
                'image' => 'frontend/images/blog/3.jpg',
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating posts...');

        Schema::disableForeignKeyConstraints();
        DB::table('posts')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('posts')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Posts migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
