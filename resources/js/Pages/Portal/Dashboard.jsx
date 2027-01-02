import { Link, router, usePage } from '@inertiajs/react';
import { card, heading, muted, secondaryButton } from '@/Components/Portal/styles';
import { useAlert } from '@/Contexts/Global/AlertContext';
import PortalLayout from '@/Layouts/Portal/PortalLayout';

const statCards = [
    { key: 'products', label: 'Menu FnB', icon: 'fa-utensils' },
    { key: 'product-categories', label: 'Kategori', icon: 'fa-tags' },
    { key: 'gallery', label: 'Foto galeri', icon: 'fa-images' },
    { key: 'team', label: 'Anggota tim', icon: 'fa-users' },
    { key: 'testimonials', label: 'Testimoni', icon: 'fa-comment-dots' },
    { key: 'posts', label: 'Artikel', icon: 'fa-newspaper' },
];

function StatusSwitch({ checked, onToggle, children }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={onToggle}
            className="flex items-center gap-3 rounded-full bg-white/10 py-2 pl-2 pr-5 text-sm font-semibold transition hover:bg-white/20"
        >
            <span className={`flex h-7 w-12 rounded-full p-1 transition ${checked ? 'bg-emerald-500' : 'bg-stone-500'}`}>
                <span className={`h-5 w-5 rounded-full bg-white transition ${checked ? 'translate-x-5' : ''}`} />
            </span>
            {children}
        </button>
    );
}

export default function Dashboard({
    stats,
    categories,
    latestProducts,
    isOpen,
    orderStatus,
    pendingOrders,
}) {
    const { auth } = usePage().props;
    const { showAlert } = useAlert();
    const largestCategory = Math.max(1, ...categories.map((category) => category.products_count));

    const toggleStatus = () => {
        router.patch(
            route('portal.status'),
            { is_open: !isOpen },
            {
                preserveScroll: true,
                onSuccess: () =>
                    showAlert(isOpen ? 'Kafe ditandai tutup.' : 'Kafe ditandai buka.', {
                        type: 'success',
                    }),
            },
        );
    };

    const toggleOrderStatus = () => {
        router.patch(
            route('portal.order-status'),
            { accepts_orders: !orderStatus.enabled },
            {
                preserveScroll: true,
                onSuccess: () =>
                    showAlert(
                        orderStatus.enabled
                            ? 'Penerimaan pesanan dihentikan.'
                            : 'Penerimaan pesanan diaktifkan.',
                        { type: 'success' },
                    ),
            },
        );
    };

    return (
        <PortalLayout title="Dashboard">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cafe-primary to-cafe-primary-dark p-7 text-white sm:p-9">
                <i
                    className="fas fa-mug-hot pointer-events-none absolute -bottom-6 right-6 text-[9rem] text-white/[0.07]"
                    aria-hidden="true"
                />
                <p className="font-['Dancing_Script',cursive] text-2xl text-cafe-tan">
                    Selamat datang kembali
                </p>
                <h2 className={`${heading} mt-1 text-3xl`}>{auth.user.name}</h2>
                {orderStatus !== null && (
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                        {isOpen !== null && (
                            <StatusSwitch checked={isOpen} onToggle={toggleStatus}>
                                Kafe sedang {isOpen ? 'buka' : 'tutup'}
                            </StatusSwitch>
                        )}
                        <StatusSwitch checked={orderStatus.enabled} onToggle={toggleOrderStatus}>
                            {orderStatus.enabled ? 'Menerima pesanan' : 'Tidak menerima pesanan'}
                        </StatusSwitch>
                        {isOpen !== null && (
                            <Link href={route('portal.settings.application')} className="text-sm font-semibold text-cafe-tan hover:text-white">
                                Atur isi landing page <i className="fas fa-arrow-right ml-1" aria-hidden="true" />
                            </Link>
                        )}
                        {orderStatus.enabled && !orderStatus.cafeOpen && (
                            <p className="w-full text-xs text-cafe-tan">
                                Kafe sedang tutup, jadi pelanggan belum bisa memesan.
                            </p>
                        )}
                    </div>
                )}
            </section>

            {pendingOrders !== null && (
                <Link
                    href={route('portal.orders.index')}
                    className={`${card} mt-6 flex items-center justify-between gap-4 p-5 transition hover:shadow-xl`}
                >
                    <span className="flex items-center gap-3 text-sm font-semibold">
                        <i className="fas fa-receipt text-lg text-cafe-secondary" aria-hidden="true" />
                        {pendingOrders} pesanan menunggu konfirmasi
                    </span>
                    <i className="fas fa-arrow-right text-cafe-secondary" aria-hidden="true" />
                </Link>
            )}

            {stats !== null && (
                <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
                    {statCards.map((stat) => (
                        <Link
                            key={stat.key}
                            href={route(`portal.${stat.key}.index`)}
                            className={`${card} group flex items-center gap-4 p-5 transition hover:-translate-y-1 hover:shadow-xl`}
                        >
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cafe-surface-soft text-lg text-cafe-secondary transition group-hover:bg-cafe-secondary group-hover:text-white dark:bg-cafe-dark">
                                <i className={`fas ${stat.icon}`} aria-hidden="true" />
                            </span>
                            <span>
                                <span className={`${heading} block text-3xl`}>{stats[stat.key]}</span>
                                <span className={`text-xs ${muted}`}>{stat.label}</span>
                            </span>
                        </Link>
                    ))}
                </div>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
                <section className={`${card} p-6`}>
                    <h2 className={`${heading} text-xl`}>Menu per kategori</h2>
                    <ul className="mt-5 space-y-4">
                        {categories.map((category) => (
                            <li key={category.id}>
                                <div className="flex justify-between text-sm">
                                    <span>
                                        {category.name}
                                    </span>
                                    <span className="font-semibold">{category.products_count}</span>
                                </div>
                                <div className="mt-1.5 h-2 rounded-full bg-cafe-surface dark:bg-cafe-dark">
                                    <div
                                        className="h-2 rounded-full bg-gradient-to-r from-cafe-secondary to-cafe-earth"
                                        style={{ width: `${(category.products_count / largestCategory) * 100}%` }}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                <section className={`${card} p-6`}>
                    <h2 className={`${heading} text-xl`}>Menu terbaru</h2>
                    <ul className="mt-4 divide-y divide-cafe-border/60 dark:divide-cafe-dark-border/50">
                        {latestProducts.map((product) => (
                            <li key={product.id} className="flex items-center gap-4 py-3">
                                {product.image ? (
                                    <img src={product.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
                                ) : (
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cafe-surface dark:bg-cafe-dark">
                                        <i className="fas fa-utensils text-cafe-earth" aria-hidden="true" />
                                    </span>
                                )}
                                <span className="min-w-0 flex-1 truncate text-sm font-medium">{product.title}</span>
                                <span className="text-sm font-semibold">¥{product.price.toLocaleString('ja-JP')}</span>
                            </li>
                        ))}
                    </ul>
                    {stats !== null && (
                        <Link href={route('portal.products.index')} className={`${secondaryButton} mt-4`}>
                            Kelola menu
                        </Link>
                    )}
                </section>
            </div>
        </PortalLayout>
    );
}
