<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigratePostCategories extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:post-categories';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Post Categories';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            ['id' => 1, 'name' => 'Cerita', 'sort_order' => 1],
            ['id' => 2, 'name' => 'Suasana', 'sort_order' => 2],
            ['id' => 3, 'name' => 'Kabar', 'sort_order' => 3],
            ['id' => 4, 'name' => 'Promo', 'sort_order' => 4],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating post categories...');

        Schema::disableForeignKeyConstraints();
        DB::table('post_categories')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('post_categories')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Post categories migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
