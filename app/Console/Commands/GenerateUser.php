<?php

namespace App\Console\Commands;

use App\Models\MHAlamat;
use App\Models\MHBiodata;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class GenerateUser extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'migrate:generate-user';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Membuat data user';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $users = [
            [
                'id' => 1,
                'name' => "Hendra" . " " . "Ahmadillah",
                'first_name' => "Hendra",
                'last_name' => "Ahmadillah",
                'full_name' => "Hendra" . " " . "Ahmadillah",
                'role_id' => 1,
                "username" => "hendrayna55",
                'email' => "hendrayna55@gmail.com",
                'password' => Hash::make("Ahmadillah20"),
                "time_at" => now(),

                "level_bahasa_jepang" => "N4",
                "foto_profile" => "hendra-ahmadillah.jpeg",
                "pas_photo" => "hendra-ahmadillah.jpeg",
                "jenis_identitas" => "KTP",
                "nomor_identitas" => "3203012001000005",
                "gender" => "Laki-laki",
                "pekerjaan" => "Programmer",
                "pendidikan_terakhir" => "S1",
                "nama_institusi_pendidikan_terakhir" => "UIN Sunan Gunung Djati Bandung",
                "tempat_lahir" => "Jakarta",
                "tanggal_lahir" => "2000-01-20",
                "nomor_whatsapp" => "6281521941914",
                "agama" => "Islam",
                "status_pernikahan" => "Belum Menikah",

                "provinsi" => 32,
                "kota" => "32.03",
                "kecamatan" => "32.03.04",
                "kelurahan" => "32.03.04.2003",
                "rw" => "01",
                "rt" => "01",
                "detail_alamat" => "Perumahan BRIS Residence Blok A No 7",
                "alamat_domisili" => "Gg. Cikutra VII, Cibeunying Kaler, Kota Bandung, Jawa Barat",
                "domisili_is_same" => 0,
            ],
        ];

        try {
            $this->info("Mulai seeding data...");
            
            foreach ($users as $user) {
                $nama = $user['full_name'];
    
                $this->info("Membuat data $nama...");
    
                DB::table('users')->insert([
                    'id' => $user['id'],
                    'name' => $user['first_name'] . " " . $user['last_name'],
                    'first_name' => $user['first_name'],
                    'last_name' => $user['last_name'],
                    'full_name' => $user['first_name'] . " " . $user['last_name'],
                    'email' => $user['email'],
                    'password' => $user['password'],
                    'role_id' => $user['role_id'],
                    "username" => $user['username'],
                    "email_verified_at" => now(),
                    "updated_at" => now(),
                    "updated_at" => now(),
                ]);
    
                DB::table('mh_biodatas')->insert([
                    'id' => $user['id'],
                    'user_id' => $user['id'],
                    "level_bahasa_jepang" => $user['level_bahasa_jepang'],
                    "foto_profile" => $user['foto_profile'],
                    "pas_photo" => $user['pas_photo'],
                    "jenis_identitas" => $user['jenis_identitas'],
                    "nomor_identitas" => $user['nomor_identitas'],
                    "gender" => $user['gender'],
                    "pekerjaan" => $user['pekerjaan'],
                    "pendidikan_terakhir" => $user['pendidikan_terakhir'],
                    "nama_institusi_pendidikan_terakhir" => $user['nama_institusi_pendidikan_terakhir'],
                    "tempat_lahir" => $user['tempat_lahir'],
                    "tanggal_lahir" => $user['tanggal_lahir'],
                    "nomor_whatsapp" => $user['nomor_whatsapp'],
                    "agama" => $user['agama'],
                    "status_pernikahan" => $user['status_pernikahan'],
                    "updated_at" => now(),
                    "updated_at" => now(),
                ]);
    
                DB::table('mh_alamats')->insert([
                    'id' => $user['id'],
                    'user_id' => $user['id'],
                    "provinsi" => $user['provinsi'],
                    "kota" => $user['kota'],
                    "kecamatan" => $user['kecamatan'],
                    "kelurahan" => $user['kelurahan'],
                    "rw" => $user['rw'],
                    "rt" => $user['rt'],
                    "detail_alamat" => $user['detail_alamat'],
                    "alamat_domisili" => $user['alamat_domisili'],
                    "domisili_is_same" => $user['domisili_is_same'],
                    "updated_at" => now(),
                    "updated_at" => now(),
                ]);
            }

            DB::commit();
            $this->info("✅ Seeding user selesai tanpa error.");
        } catch (\Throwable $e) {
            DB::rollBack();
            $this->error("❌ Seeding user gagal: " . $e->getMessage());
        }
    }
}
