<?php

namespace App\Console\Commands;

use App\Models\SHApiToken;
use App\Models\THOrder;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ResetOrderIsteq extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reset:order-isteq';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info("Mulai reset order isteq...");
        try {
            // 2️⃣ TRANSAKSI INSERT
            DB::beginTransaction();
            
            $shApiToken = SHApiToken::where('app_id', '9ffad5f7-e24f-4086-8364-c319f096f837')->first();
            $thOrders = THOrder::where('app_id', $shApiToken->app_id)->get();
            foreach ($thOrders as $thOrder) {
                $thOrder->delete();
                $this->info("Order $thOrder->id berhasil dihapus");
            }

            DB::commit();
            $this->info("✅ Reset order isteq selesai tanpa error.");
        } catch (\Throwable $th) {
            DB::rollBack();
            
            Log::critical('Reset order isteq TOTAL GAGAL', [
                'error' => $th->getMessage(),
            ]);

            $this->error("❌ Reset order isteq gagal: {$th->getMessage()}");
        }
    }
}
