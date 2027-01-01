<?php

namespace App\Support;

use App\Models\Order;
use Illuminate\Contracts\View\View;

class OrderReceipt
{
    /** Struk versi cetak, dipakai kasir dan pelanggan. */
    public static function view(Order $order): View
    {
        abort_unless($order->isPaid(), 404);

        return view('orders.receipt', [
            'order' => $order,
            'appName' => AppSettings::values()['nama_aplikasi'] ?? 'Djakarta Cafe',
            'printable' => true,
        ]);
    }
}
