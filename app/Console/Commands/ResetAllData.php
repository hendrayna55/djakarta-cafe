<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Console\ConfirmableTrait;

class ResetAllData extends Command
{
    use ConfirmableTrait;

    /**
     * Urutannya penting: kategori diisi sebelum data yang memakainya.
     */
    private const COMMANDS = [
        'migrate:refresh',
        'migrate:sh-variabel',
        'migrate:gallery-items',
        'migrate:history-events',
        'migrate:post-categories',
        'migrate:posts',
        'migrate:product-categories',
        'migrate:products',
        'migrate:product-variants',
        'migrate:team-members',
        'migrate:testimonials',
    ];

    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:reset-all-data';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Kosongkan lalu isi ulang variabel dan semua data konten';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        if (! $this->confirmToProceed()) {
            return self::FAILURE;
        }

        foreach (self::COMMANDS as $command) {
            $this->call($command);
        }

        // Tiap perintah menangani errornya sendiri, jadi keberhasilannya dilihat dari pesan di atas
        $this->newLine();
        $this->info('Semua perintah sudah dijalankan. Periksa pesan di atas bila ada yang gagal.');

        return self::SUCCESS;
    }
}
