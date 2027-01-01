import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { card, heading, input, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';
import { formatPrice } from '@/Data/FrontEnd/menuData';
import OrderItems from './OrderItems';

/** Kasir mengetik kode dari pelanggan, memeriksa pesanan, lalu mengonfirmasi. */
export default function CheckPanel({ view, check, order }) {
    const [code, setCode] = useState(check);
    const confirmation = useForm({});

    const search = (event) => {
        event.preventDefault();

        router.get(
            route('portal.orders.index'),
            { view, check: code },
            { preserveState: true, preserveScroll: true },
        );
    };

    const close = () => {
        setCode('');
        router.get(
            route('portal.orders.index'),
            { view },
            { preserveState: true, preserveScroll: true },
        );
    };

    const confirm = () => {
        confirmation.transform(() => ({ confirm_code: check }));
        confirmation.post(route('portal.orders.confirm', order.id));
    };

    const cancel = () => {
        if (window.confirm(`Batalkan order ${order.code}?`)) {
            router.post(route('portal.orders.cancel', order.id), {}, { preserveScroll: true });
        }
    };

    return (
        <section className={`${card} p-6`}>
            <h2 className={`${heading} text-xl`}>Verifikasi di kasir</h2>
            <p className={`mt-1 text-sm ${muted}`}>
                Masukkan kode konfirmasi yang ditunjukkan pelanggan.
            </p>
            <form onSubmit={search} className="mt-4 flex max-w-sm items-end gap-3">
                <input
                    required
                    inputMode="numeric"
                    maxLength={4}
                    aria-label="Kode konfirmasi"
                    placeholder="0000"
                    value={code}
                    onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
                    className={`${input} text-center !text-2xl font-bold tracking-widest`}
                />
                <button type="submit" className={primaryButton}>
                    Cek
                </button>
            </form>

            {check && !order && (
                <p role="status" className="mt-3 text-sm font-medium text-cafe-secondary-dark dark:text-cafe-secondary-light">
                    Tidak ada pesanan menunggu dengan kode {check}.
                </p>
            )}

            {order && (
                <div className="mt-5 rounded-2xl border-2 border-cafe-secondary/40 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                            <p className={`${heading} text-2xl`}>{order.code}</p>
                            <p className="font-semibold">{order.customerName}</p>
                            <p className={`text-sm ${muted}`}>{order.typeLabel}</p>
                        </div>
                        <strong className="text-xl">{formatPrice(order.total)}</strong>
                    </div>
                    <p className={`mt-3 text-xs ${muted}`}>
                        Ubah jumlah bila pelanggan ingin mengganti pesanan sebelum dikonfirmasi.
                    </p>
                    <OrderItems order={order} editable />
                    <div className="mt-4 flex flex-wrap justify-end gap-3">
                        <button type="button" onClick={close} className={secondaryButton}>
                            Tutup
                        </button>
                        <button type="button" onClick={cancel} className={secondaryButton}>
                            Batalkan pesanan
                        </button>
                        <button
                            type="button"
                            onClick={confirm}
                            disabled={confirmation.processing}
                            className={primaryButton}
                        >
                            <i className="fas fa-check" aria-hidden="true" />
                            Konfirmasi
                        </button>
                    </div>
                </div>
            )}
        </section>
    );
}
