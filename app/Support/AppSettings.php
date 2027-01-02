<?php

namespace App\Support;

use App\Models\SHVariabel;

/**
 * Isi landing page yang disimpan sebagai variabel (tabel sh_variabel).
 * Nilai "default" dipakai selama variabelnya belum pernah disimpan.
 */
class AppSettings
{
    public static function groups(): array
    {
        return [
            'Identitas' => [
                self::field('nama_aplikasi', 'Nama aplikasi', 'text', 'Djakarta Cafe', ['required', 'max:100']),
                self::field('japanese_apps_name', 'Nama dalam bahasa Jepang', 'text', 'ジャカルタカフェ'),
                self::field('logo_aplikasi', 'Logo', 'image', 'apps-logo.jpg'),
                self::field('deskripsi_aplikasi', 'Deskripsi', 'textarea'),
                self::field('meta_keyword_aplikasi', 'Kata kunci pencarian', 'text'),
                self::field('teks_footer', 'Teks footer', 'textarea'),
            ],
            'Hero' => [
                self::field('hero_badge', 'Label atas', 'text', '#1 Cafe Indonesia di Osaka'),
                self::field('hero_title', 'Judul', 'text', 'Rasa Indonesia,'),
                self::field('hero_title_accent', 'Judul berwarna', 'text', 'di tengah Osaka.'),
                self::field('teks_hero', 'Paragraf', 'textarea', 'Temukan suasana Indonesia dan nikmati momen santai bersama orang terdekat di Djakarta Cafe, Osaka.'),
                self::field('hero_image', 'Foto', 'image', 'frontend/images/about1.jpg'),
                self::field('hero_video', 'ID video YouTube', 'text', 'RXv_uIN6e-Y', ['nullable', 'regex:/^[A-Za-z0-9_-]{6,20}$/'], 'Kosongkan untuk menyembunyikan tombol video.'),
                self::field('hero_stat_1_value', 'Angka 1', 'text', '850+'),
                self::field('hero_stat_1_label', 'Keterangan 1', 'text', 'Pelanggan'),
                self::field('hero_stat_2_value', 'Angka 2', 'text', '120+'),
                self::field('hero_stat_2_label', 'Keterangan 2', 'text', 'Pilihan Menu'),
                self::field('hero_stat_3_value', 'Angka 3', 'text', '1 th'),
                self::field('hero_stat_3_label', 'Keterangan 3', 'text', 'Pengalaman'),
            ],
            'Tentang' => [
                self::field('about_title', 'Judul', 'text', 'Sejenak pulang, di tengah Osaka.'),
                self::field('about_text', 'Isi', 'textarea', "Djakarta Cafe menghadirkan suasana Indonesia untuk menemani waktu santai Anda di Osaka. Datang bersama keluarga, bertemu teman, atau singgah sejenak di sela kesibukan.\n\nJelajahi pilihan menu dan temukan informasi kunjungan di halaman ini."),
                self::field('about_image', 'Foto', 'image', 'frontend/images/about2.jpg'),
            ],
            'Promo' => [
                self::field('promo_title', 'Judul promo', 'text', 'Ada yang istimewa untuk Anda', help: 'Kosongkan untuk menyembunyikan bagian promo.'),
                self::field('promo_text', 'Isi promo', 'textarea', 'Nantikan penawaran spesial dari Djakarta Cafe.'),
                self::field('promo_ends_at', 'Berlaku sampai', 'datetime-local', '', ['nullable', 'date'], 'Kosongkan jika tidak memakai hitung mundur.'),
            ],
            'Kunjungan & Kontak' => [
                self::field('status_open', 'Status kafe', 'select', '1', ['required', 'in:0,1'], options: [
                    ['value' => '1', 'label' => 'Buka'],
                    ['value' => '0', 'label' => 'Tutup'],
                ]),
                self::field('status_order', 'Status pesanan', 'select', '1', ['required', 'in:0,1'], options: [
                    ['value' => '1', 'label' => 'Menerima pesanan'],
                    ['value' => '0', 'label' => 'Tidak menerima pesanan'],
                ]),
                self::field('jam_operasional', 'Jam operasional', 'textarea'),
                self::field('alamat', 'Alamat', 'textarea'),
                self::field('link_peta_alamat', 'Link Google Maps', 'text', '', ['nullable', 'url:http,https']),
                self::field('email_official', 'Email', 'text', '', ['nullable', 'email']),
                self::field('whatsapp_official', 'WhatsApp', 'text', '', ['nullable', 'regex:/^[0-9]{8,15}$/'], 'Angka saja, diawali kode negara.'),
            ],
            'Media Sosial' => [
                self::field('link_instagram', 'Username Instagram', 'text'),
                self::field('link_tiktok', 'Username TikTok', 'text'),
                self::field('link_facebook', 'Username Facebook', 'text'),
                self::field('link_x', 'Username X', 'text'),
                self::field('link_youtube', 'Username YouTube', 'text'),
            ],
        ];
    }

    public static function fields(): array
    {
        return array_merge(...array_values(self::groups()));
    }

    /** Nilai yang sedang berlaku: data tersimpan menimpa nilai default. */
    public static function values(): array
    {
        $defaults = array_column(self::fields(), 'default', 'name');
        $stored = SHVariabel::whereIn('code', array_keys($defaults))->pluck('value', 'code')->all();

        return array_merge($defaults, $stored);
    }

    /** Pelanggan hanya bisa memesan saat kafe buka dan sedang menerima pesanan. */
    public static function acceptsOrders(): bool
    {
        $values = self::values();

        return $values['status_open'] === '1' && $values['status_order'] === '1';
    }

    /** Isian teks yang variabelnya bertipe 1, sehingga memakai editor teks. */
    public static function richTextCodes(): array
    {
        $textFields = array_filter(
            self::fields(),
            fn (array $field) => in_array($field['type'], ['text', 'textarea'], true),
        );

        return SHVariabel::whereIn('code', array_column($textFields, 'name'))
            ->where('type', 1)
            ->pluck('code')
            ->all();
    }

    public static function save(string $code, string $value, int $userId): void
    {
        $variable = SHVariabel::firstOrNew(['code' => $code]);

        if (! $variable->exists) {
            $field = array_column(self::fields(), null, 'name')[$code];
            $variable->fill(['name' => $field['label'], 'type' => 2, 'created_by' => $userId]);
        }

        $variable->fill(['value' => $value, 'updated_by' => $userId])->save();
    }

    private static function field(
        string $name,
        string $label,
        string $type,
        string $default = '',
        ?array $rules = null,
        ?string $help = null,
        ?array $options = null,
    ): array {
        $rules ??= $type === 'image'
            ? ['nullable', ...Uploads::RULES]
            : ['nullable', 'string', 'max:2000'];

        return compact('name', 'label', 'type', 'default', 'rules', 'help', 'options');
    }
}
