import { Link } from '@inertiajs/react';
import { formatPrice } from '@/Data/FrontEnd/menuData';
import CartLine from './CartLine';
import CheckoutForm from './CheckoutForm';

export default function Cart({
    items,
    total,
    existingOrder,
    onEdit,
    onChangeQuantity,
    onOrderClosed,
}) {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <aside
            id="cart"
            aria-labelledby="cart-heading"
            className="scroll-mt-28 rounded-[22px] border border-[#f1e8df] bg-white p-6 shadow-[0_10px_35px_rgba(39,30,20,0.08)] dark:border-cafe-dark-border dark:bg-cafe-dark-card lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto"
        >
            <div className="flex items-center justify-between gap-4 border-b border-[#eee8e2] pb-5 dark:border-cafe-dark-border">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        {existingOrder ? 'Tambahan' : 'Pilihan Anda'}
                    </p>
                    <h2
                        id="cart-heading"
                        className="mt-1 font-['Playfair_Display',serif] text-2xl font-bold text-cafe-primary dark:text-cafe-dark-text"
                    >
                        Keranjang
                    </h2>
                </div>
                <span className="rounded-full bg-cafe-selection px-3 py-1 text-sm font-semibold text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan">
                    {count} item
                </span>
            </div>

            {items.length === 0 ? (
                <div className="py-10 text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cafe-selection text-2xl text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-secondary-light">
                        <i className="fas fa-mug-hot" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-semibold text-cafe-primary dark:text-cafe-dark-text">
                        Keranjang masih kosong
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#777] dark:text-cafe-dark-muted">
                        Pilih kopi, teh, atau hidangan favorit Anda.
                    </p>
                </div>
            ) : (
                <ul className="space-y-5 py-5">
                    {items.map((item) => (
                        <CartLine
                            key={item.key}
                            item={item}
                            onEdit={onEdit}
                            onChangeQuantity={onChangeQuantity}
                        />
                    ))}
                </ul>
            )}

            <div className="border-t border-[#eee8e2] pt-5 dark:border-cafe-dark-border">
                <div className="flex items-center justify-between text-base font-bold text-cafe-primary dark:text-cafe-dark-text">
                    <span>Total</span>
                    <output aria-live="polite">{formatPrice(total)}</output>
                </div>
                <CheckoutForm
                    items={items}
                    existingOrder={existingOrder}
                    onOrderClosed={onOrderClosed}
                />
                {!existingOrder && (
                    <Link
                        href={route('order.track')}
                        className="mt-3 block text-center text-xs font-semibold text-cafe-secondary-dark hover:underline dark:text-cafe-secondary-light"
                    >
                        Sudah memesan? Lacak pesanan
                    </Link>
                )}
            </div>
        </aside>
    );
}
