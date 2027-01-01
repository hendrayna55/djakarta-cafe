<?php

namespace App\Mail;

use App\Models\Order;
use App\Support\AppSettings;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class OrderPlacedMail extends Mailable
{
    public function __construct(public Order $order) {}

    public function envelope(): Envelope
    {
        return new Envelope(subject: "Pesanan {$this->order->code} kami terima");
    }

    public function content(): Content
    {
        return new Content(view: 'emails.order-placed', with: [
            'appName' => AppSettings::values()['nama_aplikasi'] ?? 'Djakarta Cafe',
            'trackUrl' => route('order.show', $this->order->access_token),
        ]);
    }
}
