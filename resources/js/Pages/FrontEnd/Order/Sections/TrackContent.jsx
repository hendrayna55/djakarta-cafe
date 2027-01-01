import { Link, useForm } from '@inertiajs/react';
import { formatPrice } from '@/Data/FrontEnd/menuData';

const card =
    'rounded-[22px] border border-[#f1e8df] bg-white p-6 shadow-[0_10px_35px_rgba(39,30,20,0.08)] dark:border-cafe-dark-border dark:bg-cafe-dark-card sm:p-8';

const input =
    'mt-1 w-full rounded-xl border border-cafe-border bg-white px-4 py-3 text-sm text-cafe-primary focus:border-cafe-secondary focus:ring-cafe-secondary dark:border-cafe-dark-border dark:bg-cafe-dark dark:text-cafe-dark-text';

export default function TrackContent({ orders }) {
    const form = useForm({ code: '', confirm_code: '' });

    const digits = (field) => (event) =>
        form.setData(field, event.target.value.replace(/\D/g, ''));

    const search = (event) => {
        event.preventDefault();
        form.post(route('order.find'), { preserveScroll: 'errors' });
    };

    return (
        <div id="hero" className="bg-cafe-surface px-4 pb-20 pt-10 dark:bg-cafe-dark">
            <div className="mx-auto max-w-2xl space-y-6 text-cafe-primary dark:text-cafe-dark-text">
                <h1 className="text-center font-['Playfair_Display',serif] text-3xl font-bold">
                    Lacak Pesanan
                </h1>

                {orders.length > 0 && (
                    <section aria-labelledby="my-orders" className={card}>
                        <h2 id="my-orders" className="text-lg font-bold">
                            Pesanan Anda
                        </h2>
                        <ul className="mt-3 divide-y divide-cafe-border/60 dark:divide-cafe-dark-border">
                            {orders.map((order) => (
                                <li key={order.id}>
                                    <Link
                                        href={route('order.show', order.token)}
                                        className="flex items-center justify-between gap-4 py-3 text-sm hover:text-cafe-secondary-dark dark:hover:text-cafe-secondary-light"
                                    >
                                        <span>
                                            <strong className="block">{order.code}</strong>
                                            <span className="text-xs text-[#777] dark:text-cafe-dark-muted">
                                                {order.isPaid ? 'Lunas' : order.statusLabel}
                                            </span>
                                        </span>
                                        <span className="font-semibold">
                                            {formatPrice(order.total)}
                                            <i className="fas fa-chevron-right ml-3 text-xs" aria-hidden="true" />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                <form onSubmit={search} className={card}>
                    <h2 className="text-lg font-bold">Cari pesanan</h2>
                    <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_150px]">
                        <label className="text-xs font-semibold">
                            Nomor order
                            <input
                                required
                                inputMode="numeric"
                                maxLength={14}
                                value={form.data.code}
                                onChange={digits('code')}
                                className={input}
                            />
                        </label>
                        <label className="text-xs font-semibold">
                            Kode konfirmasi
                            <input
                                required
                                inputMode="numeric"
                                maxLength={4}
                                value={form.data.confirm_code}
                                onChange={digits('confirm_code')}
                                className={input}
                            />
                        </label>
                    </div>
                    {(form.errors.code || form.errors.confirm_code) && (
                        <p role="alert" className="mt-3 text-sm font-medium text-cafe-secondary-dark dark:text-cafe-secondary-light">
                            {form.errors.code || form.errors.confirm_code}
                        </p>
                    )}
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="mt-4 w-full rounded-xl bg-cafe-secondary py-3 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark disabled:opacity-50"
                    >
                        Cari
                    </button>
                </form>

                <p className="text-center">
                    <Link
                        href={route('order.index')}
                        className="text-sm font-semibold text-cafe-secondary-dark hover:underline dark:text-cafe-secondary-light"
                    >
                        Pesan menu
                    </Link>
                </p>
            </div>
        </div>
    );
}
