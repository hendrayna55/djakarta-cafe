<?php

namespace App\Mail;

use App\Models\Order;
use App\Support\AppSettings;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class OrderReceiptMail extends Mailable
{
    public function __construct(public Order $order) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Struk pembayaran pesanan {$this->order->code}");
    }

    public function content(): Content
    {
        return new Content(view: 'orders.receipt', with: [
            'appName' => AppSettings::values()['nama_aplikasi'] ?? 'Djakarta Cafe',
        ]);
    }
}
