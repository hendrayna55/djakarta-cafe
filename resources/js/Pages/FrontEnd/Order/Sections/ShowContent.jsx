import { Link, router } from '@inertiajs/react';
import { useEffect } from 'react';
import { formatPrice } from '@/Data/FrontEnd/menuData';
import OrderStatus from './OrderStatus';
import StarRating from './StarRating';

const card =
    'rounded-[22px] border border-[#f1e8df] bg-white p-6 shadow-[0_10px_35px_rgba(39,30,20,0.08)] dark:border-cafe-dark-border dark:bg-cafe-dark-card sm:p-8';

const primaryLink =
    'inline-flex items-center justify-center gap-2 rounded-xl bg-cafe-secondary px-5 py-3 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark';

export default function ShowContent({ token, order, ratings }) {
    // Status diperbarui kasir, jadi halaman ini mengambil ulang secara berkala
    useEffect(() => {
        if (!order.canAdd) {
            return undefined;
        }

        const timer = setInterval(() => router.reload({ only: ['order', 'ratings'] }), 15000);

        return () => clearInterval(timer);
    }, [order.canAdd]);

    const rate = (itemId, rating) =>
        router.post(
            route('order.rate', { token, item: itemId }),
            { rating },
            { preserveScroll: true },
        );

    return (
        <div id="hero" className="bg-cafe-surface px-4 pb-20 pt-10 dark:bg-cafe-dark">
            <div className="mx-auto max-w-2xl space-y-6 text-cafe-primary dark:text-cafe-dark-text">
                <article className={card}>
                    <OrderStatus order={order} />

                    <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-cafe-border/60 pt-6 text-sm dark:border-cafe-dark-border">
                        <div>
                            <dt className="text-xs text-[#777] dark:text-cafe-dark-muted">Pemesan</dt>
                            <dd className="font-semibold">{order.customerName}</dd>
                        </div>
                        <div>
                            <dt className="text-xs text-[#777] dark:text-cafe-dark-muted">Jenis</dt>
                            <dd className="font-semibold">{order.typeLabel}</dd>
                        </div>
                    </dl>

                    <ul className="mt-4 divide-y divide-cafe-border/60 dark:divide-cafe-dark-border">
                        {order.items.map((item) => (
                            <li key={item.id} className="flex justify-between gap-4 py-3 text-sm">
                                <div>
                                    <p className="font-semibold">
                                        {item.quantity} × {item.name}
                                        {item.variant && ` (${item.variant})`}
                                        {item.isAdditional && (
                                            <span className="ml-2 rounded-full bg-cafe-selection px-2 py-0.5 text-[0.65rem] text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan">
                                                Tambahan
                                            </span>
                                        )}
                                    </p>
                                    {item.note && (
                                        <p className="text-xs text-[#777] dark:text-cafe-dark-muted">
                                            Catatan: {item.note}
                                        </p>
                                    )}
                                    {item.isDone && (
                                        <>
                                            <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                                                <i className="fas fa-check mr-1" aria-hidden="true" />
                                                Sudah disajikan
                                            </p>
                                            <div className="mt-1">
                                                <StarRating
                                                    value={ratings[item.id]}
                                                    label={item.name}
                                                    onRate={(rating) => rate(item.id, rating)}
                                                />
                                            </div>
                                        </>
                                    )}
                                </div>
                                <span className="shrink-0">
                                    {formatPrice(item.price * item.quantity)}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex justify-between border-t border-cafe-border/60 pt-4 text-lg font-bold dark:border-cafe-dark-border">
                        <span>Total</span>
                        <span>{formatPrice(order.total)}</span>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                        {order.canAdd && (
                            <Link href={route('order.add', token)} className={primaryLink}>
                                <i className="fas fa-plus" aria-hidden="true" />
                                Tambah menu
                            </Link>
                        )}
                        {order.isPaid && (
                            <a
                                href={route('order.receipt', token)}
                                target="_blank"
                                rel="noreferrer"
                                className={primaryLink}
                            >
                                <i className="fas fa-receipt" aria-hidden="true" />
                                Lihat struk
                            </a>
                        )}
                    </div>

                    {order.customerEmail && (
                        <p className="mt-4 text-center text-xs text-[#777] dark:text-cafe-dark-muted">
                            {order.isPaid ? 'Struk' : 'Detail pesanan'} juga dikirim ke{' '}
                            {order.customerEmail}.
                        </p>
                    )}
                </article>

                <div className="flex justify-center gap-6 text-sm font-semibold text-cafe-secondary-dark dark:text-cafe-secondary-light">
                    <Link href={route('order.track')} className="hover:underline">
                        Semua pesanan saya
                    </Link>
                    <Link href={route('order.index')} className="hover:underline">
                        Pesan menu lagi
                    </Link>
                </div>
            </div>
        </div>
    );
}
