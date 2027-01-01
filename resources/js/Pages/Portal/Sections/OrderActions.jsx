import { router } from '@inertiajs/react';
import { useState } from 'react';
import { input, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';

export default function OrderActions({ order, paymentMethods }) {
    const [method, setMethod] = useState(Object.keys(paymentMethods)[0]);

    const pay = () =>
        router.post(
            route('portal.orders.pay', order.id),
            { payment_method: method },
            { preserveScroll: true },
        );

    const cancel = () => {
        if (window.confirm(`Batalkan order ${order.code}?`)) {
            router.post(route('portal.orders.cancel', order.id), {}, { preserveScroll: true });
        }
    };

    return (
        <div className="flex flex-wrap items-center justify-end gap-2">
            {order.status === 'waiting' && (
                <span className={`text-xs ${muted}`}>Cek kode konfirmasi untuk memproses.</span>
            )}
            {order.isCancellable && (
                <button type="button" onClick={cancel} className={secondaryButton}>
                    Batalkan
                </button>
            )}
            {order.status === 'done' && !order.isPaid && (
                <>
                    <select
                        aria-label="Metode pembayaran"
                        value={method}
                        onChange={(event) => setMethod(event.target.value)}
                        className={`${input} !mt-0 !w-32`}
                    >
                        {Object.entries(paymentMethods).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                    <button type="button" onClick={pay} className={primaryButton}>
                        Tandai dibayar
                    </button>
                </>
            )}
            {order.isPaid && (
                <>
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                        Lunas · {order.paymentMethodLabel}
                    </span>
                    <a
                        href={route('portal.orders.receipt', order.id)}
                        target="_blank"
                        rel="noreferrer"
                        className={secondaryButton}
                    >
                        <i className="fas fa-print" aria-hidden="true" />
                        Struk
                    </a>
                </>
            )}
        </div>
    );
}
