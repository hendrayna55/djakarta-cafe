<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateHistoryEvents extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:history-events';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe History Events';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            [
                'id' => 1,
                'label' => 'Awal',
                'title' => 'Rindu Rasa Rumah',
                'description' => 'Berawal dari keinginan menikmati kopi dan masakan Indonesia di Osaka.',
                'sort_order' => 1,
            ],
            [
                'id' => 2,
                'label' => 'Tumbuh',
                'title' => 'Meja untuk Semua',
                'description' => 'Menjadi tempat berkumpul warga Indonesia dan teman-teman di Jepang.',
                'sort_order' => 2,
            ],
            [
                'id' => 3,
                'label' => 'Kini',
                'title' => 'Djakarta Cafe',
                'description' => 'Menyajikan kopi, teh, dan hidangan Nusantara dengan suasana hangat.',
                'sort_order' => 3,
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating history events...');

        Schema::disableForeignKeyConstraints();
        DB::table('history_events')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('history_events')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('History events migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
