import ProductImage from './ProductImage';
import { formatPrice } from '@/Data/FrontEnd/menuData';

export default function Cart({ items, total, onChangeQuantity }) {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <aside
            id="cart"
            aria-labelledby="cart-heading"
            className="scroll-mt-28 rounded-[22px] border border-[#f1e8df] bg-white p-6 shadow-[0_10px_35px_rgba(39,30,20,0.08)] dark:border-[#41464b] dark:bg-[#292d31] lg:sticky lg:top-28"
        >
            <div className="flex items-center justify-between gap-4 border-b border-[#eee8e2] pb-5 dark:border-[#41464b]">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d5291b] dark:text-[#ff887b]">
                        Your selection
                    </p>
                    <h2
                        id="cart-heading"
                        className="mt-1 font-['Playfair_Display',serif] text-2xl font-bold text-[#1a1a1a] dark:text-[#f5f2ee]"
                    >
                        Your Cart
                    </h2>
                </div>
                <span className="rounded-full bg-[#fff1e9] px-3 py-1 text-sm font-semibold text-[#b23c28] dark:bg-[#49372e] dark:text-[#ffd1a2]">
                    {count} {count === 1 ? 'item' : 'items'}
                </span>
            </div>

            {items.length === 0 ? (
                <div className="py-10 text-center">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fff1e9] text-2xl text-[#d5291b] dark:bg-[#49372e] dark:text-[#ffab98]">
                        <i className="fas fa-shopping-basket" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                        Your cart is empty
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#777] dark:text-[#c0c5ca]">
                        Choose something delicious from the menu to get started.
                    </p>
                </div>
            ) : (
                <ul className="max-h-[420px] space-y-5 overflow-y-auto py-5">
                    {items.map((item) => (
                        <li key={item.key} className="flex gap-3">
                            <ProductImage product={item} compact />
                            <div className="min-w-0 flex-1">
                                <div className="flex justify-between gap-2">
                                    <h3 className="text-sm font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                        {item.title}
                                        {item.variant && (
                                            <span className="mt-1 block text-xs font-normal text-[#777] dark:text-[#c0c5ca]">
                                                {item.variant.label}
                                            </span>
                                        )}
                                    </h3>
                                    <button
                                        type="button"
                                        onClick={() => onChangeQuantity(item.key, -item.quantity)}
                                        aria-label={`Remove ${item.title}${item.variant ? ` ${item.variant.label}` : ''} from cart`}
                                        className="self-start text-[#888] hover:text-[#e8281a] dark:text-[#c0c5ca]"
                                    >
                                        <i className="fas fa-times" aria-hidden="true" />
                                    </button>
                                </div>
                                <div className="mt-2 flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-3 rounded-full border border-[#e8e1da] px-2 py-1 dark:border-[#535960]">
                                        <button
                                            type="button"
                                            onClick={() => onChangeQuantity(item.key, -1)}
                                            aria-label={`Decrease ${item.title}${item.variant ? ` ${item.variant.label}` : ''} quantity`}
                                            className="h-6 w-6 text-[#d5291b] dark:text-[#ff887b]"
                                        >
                                            <i
                                                className="fas fa-minus text-xs"
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <span className="min-w-[1rem] text-center text-sm font-semibold">
                                            {item.quantity}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => onChangeQuantity(item.key, 1)}
                                            aria-label={`Increase ${item.title}${item.variant ? ` ${item.variant.label}` : ''} quantity`}
                                            className="h-6 w-6 text-[#d5291b] dark:text-[#ff887b]"
                                        >
                                            <i className="fas fa-plus text-xs" aria-hidden="true" />
                                        </button>
                                    </div>
                                    <strong className="text-sm text-[#1a1a1a] dark:text-[#f5f2ee]">
                                        {formatPrice(item.price * item.quantity)}
                                    </strong>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            <div className="border-t border-[#eee8e2] pt-5 dark:border-[#41464b]">
                <div className="flex items-center justify-between text-base font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                    <span>Total</span>
                    <output aria-live="polite">{formatPrice(total)}</output>
                </div>
                <p className="mt-2 text-xs leading-5 text-[#777] dark:text-[#c0c5ca]">
                    Menu and prices are examples. Your cart is kept only while this page is open.
                </p>
                <button
                    type="button"
                    disabled
                    className="mt-5 w-full cursor-not-allowed rounded-xl bg-[#e8e1da] px-4 py-3.5 text-sm font-semibold text-[#777] dark:bg-[#41464b] dark:text-[#c0c5ca]"
                >
                    Checkout unavailable
                </button>
                <p className="mt-2 text-center text-xs leading-5 text-[#777] dark:text-[#c0c5ca]">
                    Online ordering and payment are not connected yet.
                </p>
            </div>
        </aside>
    );
}
