<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class MigrateSHVariabel extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:sh-variabel';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Migrate Djakarta Cafe SH Variabel';

    /**
     * Data
     */
    private function datas(): array
    {
        return [
            [
                'name' => "Nama Aplikasi",
                "code" => "nama_aplikasi",
                "type" => 2,
                "value" => "Djakarta Cafe"
            ],
            [
                'name' => "Japanese Application Name",
                "code" => "japanese_apps_name",
                "type" => 2,
                "value" => "ジャカルタカフェ"
            ],
            [
                'name' => "Nama Singkatan Aplikasi",
                "code" => "nama_singkatan_aplikasi",
                "type" => 2,
                "value" => "Djakarta Cafe"
            ],
            [
                'name' => "Pemilik Aplikasi",
                "code" => "pemilik_aplikasi",
                "type" => 2,
                "value" => "Djakarta Cafe"
            ],
            [
                'name' => "Logo Aplikasi",
                "code" => "logo_aplikasi",
                "type" => 2,
                "value" => "apps-logo.jpg"
            ],
            [
                'name' => "Logo Navbar Light",
                "code" => "logo_navbar_light",
                "type" => 2,
                "value" => "apps-logo-light.jpg"
            ],
            [
                'name' => "Logo Navbar Dark",
                "code" => "logo_navbar_dark",
                "type" => 2,
                "value" => "apps-logo-dark.jpg"
            ],
            [
                'name' => "Versi Aplikasi",
                "code" => "versi_aplikasi",
                "type" => 2,
                "value" => "1.0.0"
            ],
            [
                'name' => "Developer",
                "code" => "developer",
                "type" => 2,
                "value" => "Kenjipedia"
            ],
            [
                'name' => "Link Developer",
                "code" => "link_developer",
                "type" => 2,
                "value" => "https://instagram.com/rhie.kenji"
            ],
            [
                'name' => "Deskripsi Aplikasi",
                "code" => "deskripsi_aplikasi",
                "type" => 2,
                "value" => "Djakarta Cafe adalah kafe yang menyajikan berbagai hidangan lezat dan minuman berkualitas di Osaka."
            ],
            [
                'name' => "Meta Deskripsi Aplikasi",
                "code" => "meta_deskripsi_aplikasi",
                "type" => 2,
                "value" => 'Djakarta Cafe adalah kafe yang menyajikan berbagai hidangan lezat dan minuman berkualitas di Osaka.'
            ],
            [
                'name' => "Meta Keyword Aplikasi",
                "code" => "meta_keyword_aplikasi",
                "type" => 2,
                "value" => 'djakarta cafe, kafe, hidangan lezat, minuman berkualitas, osaka'
            ],
            [
                'name' => "Alamat",
                "code" => "alamat",
                "type" => 2,
                "value" => 'グランドハイツ玉津 1st floor, 2 Chome-7-2 Tamatsu, Higashinari Ward, Osaka, 537-0023'
            ],
            [
                'name' => "Peta Alamat",
                "code" => "peta_alamat",
                "type" => 2,
                "value" => '<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1640.7131296526218!2d135.53815602264552!3d34.66918986511241!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e1cbe29a879d%3A0xfb30b34b037e9c5d!2z44K444Oj44Kr44Or44K_44Kr44OV44Kn!5e0!3m2!1sid!2sjp!4v1798617090010!5m2!1sid!2sjp" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>'
            ],
            [
                'name' => 'Gambar Dashboard',
                "code" => "gambar_dashboard",
                "type" => 2,
                "value" => 'gambar-dashboard.jpg',
            ],
            [
                'name' => 'Teks Dashboard',
                "code" => "teks_dashboard",
                "type" => 1,
                "value" => '<p style="text-align: justify; ">Selamat Datang di Djakarta Cafe. Silahkan akses menu Product untuk melakukan pembelian.</p>',
            ],
            [
                'name' => "Email Official",
                "code" => "email_official",
                "type" => 2,
                "value" => 'djakartacafe@kenjipedia.com'
            ],
            [
                'name' => "WhatsApp Official",
                "code" => "whatsapp_official",
                "type" => 2,
                "value" => '6281521941914'
            ],
            [
                'name' => "Link tiktok",
                "code" => "link_tiktok",
                "type" => 2,
                "value" => "@rhie.kenji",
            ],
            [
                'name' => "Link instagram",
                "code" => "link_instagram",
                "type" => 2,
                "value" => "rhie.kenji",
            ],
            [
                'name' => "Link facebook",
                "code" => "link_facebook",
                "type" => 2,
                "value" => "hendrayna55",
            ],
            [
                'name' => "Link x",
                "code" => "link_x",
                "type" => 2,
                "value" => "rhie.kenji",
            ],
            [
                'name' => "Link Youtube",
                "code" => "link_youtube",
                "type" => 2,
                "value" => "hendrayna55",
            ],
            [
                'name' => "Link Peta Alamat",
                "code" => "link_peta_alamat",
                "type" => 2,
                "value" => "https://maps.app.goo.gl/qigbhRny76mkNCbW7",
            ],
            [
                'name' => 'Teks Footer',
                "code" => "teks_footer",
                "type" => 2,
                "value" => 'Djakarta Cafe adalah tempat terbaik untuk menikmati kopi dan kuliner berkualitas Indonesia di Osaka.',
            ],
            [
                'name' => 'Teks Hero',
                "code" => "teks_hero",
                "type" => 2,
                "value" => 'Djakarta Cafe adalah tempat terbaik untuk menikmati kopi dan kuliner berkualitas Indonesia di Osaka.',
            ],
            [
                'name' => 'Status Open',
                "code" => "status_open",
                "type" => 2,
                "value" => 1,
            ],
            [
                'name' => 'Status Order',
                "code" => "status_order",
                "type" => 2,
                "value" => 1,
            ],
            [
                'name' => 'Jam Operasional',
                "code" => "jam_operasional",
                "type" => 2,
                "value" => 'Wed - Sun: 5 PM - 11 PM',
            ],
        ];
    }

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info("Memulai migrasi sh_variabel...");

        try {
            // 1️⃣ RESET TABLE (auto commit, di luar transaction)
            DB::statement('TRUNCATE TABLE sh_variabel');

            // 2️⃣ TRANSAKSI INSERT
            DB::beginTransaction();

            $rows = collect($this->datas())->map(fn ($data) => [
                'code' => $data['code'],
                'name' => $data['name'],
                'type' => $data['type'],
                'value' => $data['value'],
                'note' => null,
                'created_at' => now(),
                'updated_at' => now(),
            ])->toArray();

            DB::table('sh_variabel')->insert($rows);

            DB::commit();
            $this->info("✅ Migrasi sh_variabel selesai & ID di-reset.");
        } catch (\Throwable $e) {
            DB::rollBack();

            Log::critical('Migrasi sh_variabel TOTAL GAGAL', [
                'error' => $e->getMessage(),
            ]);

            $this->error("❌ Migrasi gagal: {$e->getMessage()}");
        }
    }
}