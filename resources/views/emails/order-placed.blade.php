<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Pesanan {{ $order->code }}</title>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #f7f1ea; color: #3b2a1a; font-family: Arial, Helvetica, sans-serif;">
    <div style="max-width: 520px; margin: 0 auto; padding: 28px; border-radius: 16px; background-color: #ffffff;">
        <h1 style="margin: 0; font-size: 20px;">{{ $appName }}</h1>
        <p style="font-size: 14px; line-height: 1.6;">
            Halo {{ $order->customer_name }}, pesanan Anda sudah kami terima.
            Silakan ke kasir untuk verifikasi pesanan.
        </p>

        <p style="margin: 16px 0 0; font-size: 13px; color: #786a5d;">Nomor order</p>
        <p style="margin: 2px 0 0; font-size: 20px; font-weight: bold;">{{ $order->code }}</p>
        <p style="margin: 16px 0 0; font-size: 13px; color: #786a5d;">Kode konfirmasi untuk kasir</p>
        <p style="margin: 2px 0 0; font-size: 34px; font-weight: bold; color: #b91c1c;">{{ $order->confirm_code }}</p>

        @include('orders.items')

        <p style="margin: 20px 0 0;">
            <a href="{{ $trackUrl }}" style="display: inline-block; padding: 12px 20px; border-radius: 999px; background-color: #b91c1c; color: #ffffff; font-size: 14px; font-weight: bold; text-decoration: none;">
                Lacak pesanan
            </a>
        </p>
    </div>
</body>
</html>
