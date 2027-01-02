import { useForm, usePage } from '@inertiajs/react';

const inputClass =
    'mt-1 w-full rounded-xl border border-cafe-border bg-white px-3 py-2 text-sm text-cafe-primary focus:border-cafe-secondary focus:ring-cafe-secondary dark:border-cafe-dark-border dark:bg-cafe-dark dark:text-cafe-dark-text';

const orderTypes = [
    { id: 'dine_in', label: 'Makan di tempat', icon: 'fa-chair' },
    { id: 'take_away', label: 'Bawa pulang', icon: 'fa-shopping-bag' },
];

function Field({ label, error, children }) {
    return (
        <label className="block text-xs font-semibold text-cafe-primary dark:text-cafe-dark-text">
            {label}
            {children}
            {error && (
                <span
                    role="alert"
                    className="mt-1 block font-medium text-cafe-secondary-dark dark:text-cafe-secondary-light"
                >
                    {error}
                </span>
            )}
        </label>
    );
}

export default function CheckoutForm({ items, existingOrder, onOrderClosed }) {
    const { auth } = usePage().props;
    const form = useForm({
        type: 'dine_in',
        customer_name: auth?.user?.name ?? '',
        customer_email: auth?.user?.email ?? '',
    });
    const itemError =
        form.errors.items ??
        Object.entries(form.errors).find(([key]) => key.startsWith('items.'))?.[1];

    const submit = (event) => {
        event.preventDefault();

        const orderItems = items.map((item) => ({
            product_id: item.productId,
            variant_id: item.variantId,
            quantity: item.quantity,
            note: item.note || null,
        }));

        form.transform((data) =>
            existingOrder ? { items: orderItems } : { ...data, items: orderItems },
        );
        form.post(
            existingOrder
                ? route('order.items.store', existingOrder.token)
                : route('order.store'),
            {
                preserveScroll: 'errors',
                // Status terima order hanya diputuskan server, karena bisa berubah kapan saja
                onError: (errors) => errors.closed && onOrderClosed(),
            },
        );
    };

    return (
        <form onSubmit={submit} className="mt-5 space-y-3">
            {!existingOrder && (
                <>
                    <div role="group" aria-label="Jenis pesanan" className="grid grid-cols-2 gap-2">
                        {orderTypes.map((type) => (
                            <button
                                key={type.id}
                                type="button"
                                aria-pressed={form.data.type === type.id}
                                onClick={() => form.setData('type', type.id)}
                                className={`rounded-xl border px-2 py-2.5 text-xs font-semibold transition ${form.data.type === type.id ? 'border-cafe-secondary bg-cafe-secondary text-white' : 'border-cafe-border text-cafe-primary hover:border-cafe-secondary dark:border-cafe-dark-border dark:text-cafe-dark-text'}`}
                            >
                                <i className={`fas ${type.icon} mr-1.5`} aria-hidden="true" />
                                {type.label}
                            </button>
                        ))}
                    </div>
                    <Field label="Nama pemesan" error={form.errors.customer_name}>
                        <input
                            required
                            maxLength={100}
                            value={form.data.customer_name}
                            onChange={(event) => form.setData('customer_name', event.target.value)}
                            className={inputClass}
                        />
                    </Field>
                    <Field label="Email (opsional)" error={form.errors.customer_email}>
                        <input
                            type="email"
                            maxLength={255}
                            value={form.data.customer_email}
                            onChange={(event) => form.setData('customer_email', event.target.value)}
                            placeholder="Untuk kirim detail pesanan"
                            className={inputClass}
                        />
                    </Field>
                </>
            )}

            {itemError && (
                <p
                    role="alert"
                    className="rounded-xl bg-cafe-selection px-3 py-2 text-xs font-medium text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan"
                >
                    {itemError}
                </p>
            )}

            <button
                type="submit"
                disabled={items.length === 0 || form.processing}
                className="w-full rounded-xl bg-cafe-secondary px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark disabled:cursor-not-allowed disabled:opacity-50"
            >
                {form.processing
                    ? 'Mengirim...'
                    : existingOrder
                      ? 'Tambahkan ke pesanan'
                      : 'Order sekarang'}
            </button>
            <p className="text-center text-xs leading-5 text-[#777] dark:text-cafe-dark-muted">
                Verifikasi di kasir, bayar setelah pesanan selesai.
            </p>
        </form>
    );
}
