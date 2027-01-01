<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Schema;

class MigrateTeamMembers extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:team-members';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe Team Members';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            [
                'id' => 1,
                'name' => 'Sari',
                'role' => 'Barista',
                'note' => 'Data contoh',
                'image' => 'frontend/images/chefs/1.jpg',
                'sort_order' => 1,
            ],
            [
                'id' => 2,
                'name' => 'Bima',
                'role' => 'Koki',
                'note' => 'Data contoh',
                'image' => 'frontend/images/chefs/2.jpg',
                'sort_order' => 2,
            ],
            [
                'id' => 3,
                'name' => 'Dewi',
                'role' => 'Pembuat Kue',
                'note' => 'Data contoh',
                'image' => 'frontend/images/chefs/3.jpg',
                'sort_order' => 3,
            ],
            [
                'id' => 4,
                'name' => 'Raka',
                'role' => 'Pramusaji',
                'note' => 'Data contoh',
                'image' => 'frontend/images/chefs/4.jpg',
                'sort_order' => 4,
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Migrating team members...');

        Schema::disableForeignKeyConstraints();
        DB::table('team_members')->truncate();
        Schema::enableForeignKeyConstraints();

        DB::beginTransaction();

        try {
            foreach ($this->datas() as $data) {
                DB::table('team_members')->insert([
                    ...$data,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            DB::commit();
            $this->info('Team members migrated successfully.');
        } catch (\Throwable $th) {
            DB::rollBack();
            Log::critical($th);
            $this->error($th->getMessage());
        }
    }
}
