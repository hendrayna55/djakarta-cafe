<?php

namespace App\Support;

use App\Mail\OrderPlacedMail;
use App\Mail\OrderReceiptMail;
use App\Models\Order;
use Illuminate\Mail\Mailable;
use Illuminate\Support\Facades\Mail;

/** Mengirim email pesanan tanpa menggagalkan transaksi bila SMTP bermasalah. */
class OrderMailer
{
    public static function placed(Order $order): void
    {
        self::send($order, new OrderPlacedMail($order));
    }

    public static function receipt(Order $order): void
    {
        self::send($order, new OrderReceiptMail($order));
    }

    private static function send(Order $order, Mailable $mail): void
    {
        if (! $order->customer_email) {
            return;
        }

        // Dikirim setelah respons agar pelanggan tidak menunggu SMTP
        defer(fn () => rescue(fn () => Mail::to($order->customer_email)->send($mail)));
    }
}
