import { router } from '@inertiajs/react';
import { useState } from 'react';
import { card, heading, input, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';

export default function OrderSearch({ view, search, total }) {
    const [code, setCode] = useState(search);

    const visit = (params) =>
        router.get(route('portal.orders.index'), params, {
            preserveState: true,
            preserveScroll: true,
        });

    const submit = (event) => {
        event.preventDefault();
        visit({ view, search: code });
    };

    const reset = () => {
        setCode('');
        visit({ view });
    };

    return (
        <section className={`${card} mt-5 p-6`}>
            <h2 className={`${heading} text-xl`}>Cari pesanan</h2>
            <p className={`mt-1 text-sm ${muted}`}>
                Masukkan kode order, lengkap atau sebagian. Semua status ikut dicari.
            </p>
            <form onSubmit={submit} className="mt-4 flex max-w-lg flex-wrap items-end gap-3">
                <input
                    type="search"
                    required
                    inputMode="numeric"
                    maxLength={14}
                    aria-label="Kode order"
                    placeholder="Kode order"
                    value={code}
                    onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
                    className={`${input} !w-auto min-w-0 flex-1`}
                />
                <button type="submit" className={primaryButton}>
                    <i className="fas fa-search" aria-hidden="true" />
                    Cari
                </button>
                {search && (
                    <button type="button" onClick={reset} className={secondaryButton}>
                        Reset
                    </button>
                )}
            </form>
            {search && (
                <p role="status" className="mt-3 text-sm font-medium">
                    {total > 0
                        ? `${total} pesanan cocok dengan "${search}".`
                        : `Tidak ada pesanan dengan kode "${search}".`}
                </p>
            )}
        </section>
    );
}
