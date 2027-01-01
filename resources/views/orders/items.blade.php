<table width="100%" cellspacing="0" cellpadding="0" style="border-collapse: collapse; margin-top: 16px; font-size: 14px;">
    @foreach ($order->items as $item)
        <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #eadfd2;">
                <strong>{{ $item->quantity }} × {{ $item->product_name }}</strong>
                @if ($item->variant_label)
                    ({{ $item->variant_label }})
                @endif
                @if ($item->note)
                    <div style="color: #786a5d; font-size: 12px;">Catatan: {{ $item->note }}</div>
                @endif
            </td>
            <td align="right" valign="top" style="padding: 10px 0; border-bottom: 1px solid #eadfd2;">
                ¥{{ number_format($item->price * $item->quantity) }}
            </td>
        </tr>
    @endforeach
    <tr>
        <td style="padding: 14px 0; font-size: 16px;"><strong>Total</strong></td>
        <td align="right" style="padding: 14px 0; font-size: 16px;"><strong>¥{{ number_format($order->total) }}</strong></td>
    </tr>
</table>
