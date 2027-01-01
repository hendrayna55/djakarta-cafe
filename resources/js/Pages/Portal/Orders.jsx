import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { card, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';
import PortalLayout from '@/Layouts/Portal/PortalLayout';
import CheckPanel from './Sections/CheckPanel';
import OrderCard from './Sections/OrderCard';
import OrderSearch from './Sections/OrderSearch';
import OrderTable from './Sections/OrderTable';

const views = [
    { id: 'waiting', label: 'Menunggu' },
    { id: 'processing', label: 'Diproses' },
    { id: 'done', label: 'Selesai' },
    { id: 'history', label: 'Riwayat' },
    { id: 'expired', label: 'Expired & Batal' },
];

const layouts = [
    { id: 'card', label: 'Tampilan kartu', icon: 'fa-th-large' },
    { id: 'table', label: 'Tampilan tabel', icon: 'fa-table' },
];

export default function Orders({ orders, view, counts, check, search, checked, paymentMethods }) {
    const { errors } = usePage().props;
    const [layout, setLayout] = useState(
        () => window.localStorage.getItem('order-layout') ?? 'card',
    );
    const error = Object.values(errors)[0];

    // Pesanan baru muncul tanpa perlu memuat ulang halaman
    useEffect(() => {
        const timer = setInterval(
            () => router.reload({ only: ['orders', 'counts', 'checked'] }),
            15000,
        );

        return () => clearInterval(timer);
    }, []);

    function changeLayout(next) {
        window.localStorage.setItem('order-layout', next);
        setLayout(next);
    }

    return (
        <PortalLayout title="Pesanan" description="Verifikasi dan pantau pesanan pelanggan.">
            <CheckPanel
                view={view}
                check={check}
                order={checked}
                paymentMethods={paymentMethods}
            />

            <OrderSearch key={search} view={view} search={search} total={orders.length} />

            {error && (
                <p
                    role="alert"
                    className="mt-4 text-sm font-medium text-cafe-secondary-dark dark:text-cafe-secondary-light"
                >
                    {error}
                </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                    {views.map((item) => {
                        const active = !search && view === item.id;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() =>
                                    router.get(route('portal.orders.index'), { view: item.id })
                                }
                                className={active ? primaryButton : secondaryButton}
                            >
                                {item.label}
                                <span className="rounded-full bg-black/10 px-2 text-xs dark:bg-white/15">
                                    {counts[item.id]}
                                </span>
                            </button>
                        );
                    })}
                </div>
                <div role="group" aria-label="Tampilan pesanan" className="flex gap-2">
                    {layouts.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            aria-label={item.label}
                            aria-pressed={layout === item.id}
                            onClick={() => changeLayout(item.id)}
                            className={`${layout === item.id ? primaryButton : secondaryButton} !px-4`}
                        >
                            <i className={`fas ${item.icon}`} aria-hidden="true" />
                        </button>
                    ))}
                </div>
            </div>

            {orders.length === 0 ? (
                <p className={`${card} mt-5 px-5 py-14 text-center text-sm ${muted}`}>
                    {search ? 'Pesanan tidak ditemukan.' : 'Belum ada pesanan.'}
                </p>
            ) : layout === 'table' ? (
                <OrderTable orders={orders} paymentMethods={paymentMethods} />
            ) : (
                <div className="mt-5 grid items-start gap-5 xl:grid-cols-2">
                    {orders.map((order) => (
                        <OrderCard key={order.id} order={order} paymentMethods={paymentMethods} />
                    ))}
                </div>
            )}
        </PortalLayout>
    );
}
