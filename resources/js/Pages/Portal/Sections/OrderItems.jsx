import { router } from '@inertiajs/react';
import { muted, secondaryButton } from '@/Components/Portal/styles';

const stepButton =
    'h-8 w-8 rounded-full border border-cafe-border text-cafe-secondary hover:bg-cafe-selection disabled:opacity-40 dark:border-cafe-dark-border dark:hover:bg-cafe-dark-selection';

/**
 * Daftar item pesanan. "editable" untuk pesanan yang belum dikonfirmasi,
 * sedangkan pesanan diproses bisa ditandai selesai per item.
 */
export default function OrderItems({ order, editable = false }) {
    const name = (item) => (item.variant ? `${item.name} (${item.variant})` : item.name);

    const changeQuantity = (item, quantity) => {
        if (quantity === 0 && !window.confirm(`Hapus ${name(item)} dari pesanan?`)) {
            return;
        }

        router.patch(
            route('portal.orders.items.update', { order: order.id, item: item.id }),
            { quantity },
            { preserveScroll: true },
        );
    };

    const complete = (item) =>
        router.patch(
            route('portal.orders.items.done', { order: order.id, item: item.id }),
            {},
            { preserveScroll: true },
        );

    return (
        <ul className="mt-3 divide-y divide-cafe-border/60 border-y border-cafe-border/60 dark:divide-cafe-dark-border dark:border-cafe-dark-border">
            {order.items.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <div className="min-w-0">
                        <p className="font-semibold">
                            {item.quantity} × {name(item)}
                            {item.isAdditional && (
                                <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-[0.65rem] text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">
                                    Tambahan
                                </span>
                            )}
                        </p>
                        {item.note && (
                            <p className="mt-0.5 font-medium text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                Catatan: {item.note}
                            </p>
                        )}
                    </div>

                    {editable && (
                        <div className="flex shrink-0 items-center gap-2">
                            <button
                                type="button"
                                aria-label={`Kurangi ${name(item)}`}
                                disabled={item.quantity === 1}
                                onClick={() => changeQuantity(item, item.quantity - 1)}
                                className={stepButton}
                            >
                                <i className="fas fa-minus text-xs" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                aria-label={`Tambah ${name(item)}`}
                                onClick={() => changeQuantity(item, item.quantity + 1)}
                                className={stepButton}
                            >
                                <i className="fas fa-plus text-xs" aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                aria-label={`Hapus ${name(item)}`}
                                onClick={() => changeQuantity(item, 0)}
                                className={stepButton}
                            >
                                <i className="fas fa-trash-alt text-xs" aria-hidden="true" />
                            </button>
                        </div>
                    )}

                    {!editable && item.isDone && (
                        <span className={`shrink-0 text-xs font-semibold ${muted}`}>
                            <i className="fas fa-check-circle mr-1 text-emerald-600" aria-hidden="true" />
                            Selesai
                        </span>
                    )}
                    {!editable && !item.isDone && order.status === 'processing' && (
                        <button
                            type="button"
                            onClick={() => complete(item)}
                            className={`${secondaryButton} shrink-0 !py-1.5`}
                        >
                            <i className="fas fa-check" aria-hidden="true" />
                            Selesai
                        </button>
                    )}
                </li>
            ))}
        </ul>
    );
}
