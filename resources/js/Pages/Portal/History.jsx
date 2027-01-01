import { Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { card, heading, input, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';
import PortalLayout from '@/Layouts/Portal/PortalLayout';

function formatValue(value) {
    if (value === null || value === undefined || value === '') {
        return '(kosong)';
    }

    return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

function HistoryRow({ history }) {
    return (
        <li className={`${card} p-5`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p className="font-semibold">
                        {history.actionLabel} · {history.tableLabel}{' '}
                        <Link
                            href={route('portal.data-histories.index', {
                                table: history.table,
                                record_id: history.recordId,
                            })}
                            className="text-cafe-secondary-dark hover:underline dark:text-cafe-secondary-light"
                        >
                            #{history.recordId}
                        </Link>
                    </p>
                    <p className={`text-sm ${muted}`}>
                        oleh {history.user ?? 'Sistem / pelanggan'}
                        {history.ip && ` · ${history.ip}`}
                    </p>
                </div>
                <time className={`text-xs ${muted}`}>
                    {new Date(history.date).toLocaleString('id-ID')}
                </time>
            </div>

            {history.changes.length > 0 && (
                <dl className="mt-3 space-y-1.5 border-t border-cafe-border/60 pt-3 text-sm dark:border-cafe-dark-border">
                    {history.changes.map((change) => (
                        <div key={change.field} className="grid gap-1 sm:grid-cols-[10rem_1fr]">
                            <dt className={muted}>{change.field}</dt>
                            <dd className="break-all">
                                <span className="line-through opacity-60">{formatValue(change.old)}</span>
                                <i className="fas fa-long-arrow-alt-right mx-2" aria-label="menjadi" />
                                <span className="font-semibold">{formatValue(change.new)}</span>
                            </dd>
                        </div>
                    ))}
                </dl>
            )}
        </li>
    );
}

export default function History({ histories, filters, tables, actions }) {
    const [form, setForm] = useState({
        table: filters.table ?? '',
        action: filters.action ?? '',
        record_id: filters.record_id ?? '',
    });

    const apply = (event) => {
        event.preventDefault();

        const query = Object.fromEntries(Object.entries(form).filter(([, value]) => value !== ''));
        router.get(route('portal.data-histories.index'), query);
    };

    const update = (name) => (event) => setForm({ ...form, [name]: event.target.value });

    return (
        <PortalLayout title="Riwayat Data" description="Jejak setiap perubahan data, dari awal sampai akhir.">
            <form onSubmit={apply} className={`${card} grid gap-3 p-5 md:grid-cols-[1fr_1fr_8rem_auto]`}>
                <select value={form.table} onChange={update('table')} aria-label="Data" className={input}>
                    <option value="">Semua data</option>
                    {Object.entries(tables).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
                <select value={form.action} onChange={update('action')} aria-label="Aksi" className={input}>
                    <option value="">Semua aksi</option>
                    {Object.entries(actions).map(([value, label]) => (
                        <option key={value} value={value}>
                            {label}
                        </option>
                    ))}
                </select>
                <input
                    type="number"
                    min="1"
                    value={form.record_id}
                    onChange={update('record_id')}
                    placeholder="ID data"
                    aria-label="ID data"
                    className={input}
                />
                <button type="submit" className={primaryButton}>
                    Terapkan
                </button>
            </form>

            <h2 className={`${heading} mt-6 text-xl`}>{histories.total} catatan</h2>
            <ul className="mt-3 space-y-3">
                {histories.data.map((history) => (
                    <HistoryRow key={history.id} history={history} />
                ))}
            </ul>

            {histories.data.length === 0 && (
                <p className={`${card} px-5 py-14 text-center text-sm ${muted}`}>Belum ada riwayat.</p>
            )}

            {histories.last_page > 1 && (
                <nav aria-label="Halaman riwayat" className="mt-6 flex items-center justify-center gap-4">
                    {histories.prev_page_url && (
                        <Link href={histories.prev_page_url} className={secondaryButton}>
                            Sebelumnya
                        </Link>
                    )}
                    <span className={`text-sm ${muted}`}>
                        {histories.current_page} / {histories.last_page}
                    </span>
                    {histories.next_page_url && (
                        <Link href={histories.next_page_url} className={secondaryButton}>
                            Berikutnya
                        </Link>
                    )}
                </nav>
            )}
        </PortalLayout>
    );
}
