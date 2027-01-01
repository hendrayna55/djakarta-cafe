<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Struk {{ $order->code }}</title>
    <style>
        @media print {
            body { background: #ffffff !important; }
            .no-print { display: none; }
        }
    </style>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #f7f1ea; color: #3b2a1a; font-family: Arial, Helvetica, sans-serif;">
    <div style="max-width: 420px; margin: 0 auto; padding: 28px; border-radius: 16px; background-color: #ffffff;">
        <h1 style="margin: 0; text-align: center; font-size: 20px;">{{ $appName }}</h1>
        <p style="margin: 4px 0 20px; text-align: center; font-size: 12px; color: #786a5d;">Struk pembayaran</p>

        <table width="100%" style="font-size: 13px; line-height: 1.8;">
            <tr><td>Nomor order</td><td align="right">{{ $order->code }}</td></tr>
            <tr><td>Pemesan</td><td align="right">{{ $order->customer_name }}</td></tr>
            <tr><td>Jenis</td><td align="right">{{ \App\Models\Order::TYPE_LABELS[$order->type] }}</td></tr>
            <tr><td>Dibayar</td><td align="right">{{ $order->paid_at?->timezone(\App\Models\Order::TIMEZONE)->format('d/m/Y H:i') }}</td></tr>
            <tr><td>Metode</td><td align="right">{{ \App\Models\Order::PAYMENT_METHODS[$order->payment_method] ?? '-' }}</td></tr>
        </table>

        @include('orders.items')

        <p style="margin: 16px 0 0; text-align: center; font-size: 13px;">Terima kasih, sampai jumpa lagi.</p>

        @isset($printable)
            <p class="no-print" style="margin: 20px 0 0; text-align: center;">
                <button type="button" onclick="window.print()" style="padding: 10px 22px; border: 0; border-radius: 999px; background-color: #b91c1c; color: #ffffff; font-weight: bold; cursor: pointer;">
                    Cetak
                </button>
            </p>
        @endisset
    </div>
</body>
</html>
