import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import FormField from '@/Components/Portal/FormField';
import {
    card,
    heading,
    input,
    muted,
    primaryButton,
    secondaryButton,
} from '@/Components/Portal/styles';
import { useAlert } from '@/Contexts/Global/AlertContext';
import PortalLayout from '@/Layouts/Portal/PortalLayout';
import { toPlainText } from '@/utils/Global/richText';

const PER_PAGE = 8;

function initialValues(fields, record) {
    return Object.fromEntries(
        fields.map(({ name, type, default: fallback }) => {
            if (type === 'image') {
                return [name, null];
            }

            if (type === 'variants') {
                // id dipertahankan agar perubahan varian tercatat, bukan dibuat ulang
                return [
                    name,
                    record?.variants?.map(({ id, label, price, stock, description }) => ({
                        id,
                        label,
                        price,
                        stock,
                        description: description ?? '',
                    })) ?? [],
                ];
            }

            const emptyValue = type === 'checkbox' ? false : '';

            return [name, record ? (record[name] ?? emptyValue) : (fallback ?? emptyValue)];
        }),
    );
}

// Sebagian field berganti bentuk isian mengikuti nilai field lain (lihat "typeFrom")
function resolveType(field, data) {
    return field.types?.[data[field.typeFrom]] ?? field.type;
}

// Field "sumOf" terkunci dan berisi jumlah nilai baris lain, misalnya stok dari varian
function resolveField(field, data) {
    const resolved = { ...field, type: resolveType(field, data) };
    const rows = data[field.sumOf] ?? [];

    if (rows.length === 0) {
        return { field: resolved, value: data[field.name] };
    }

    return {
        field: { ...resolved, disabled: true, help: 'Dihitung dari stok tiap varian.' },
        value: rows.reduce((sum, row) => sum + Number(row[field.name] || 0), 0),
    };
}

function RecordForm({ resourceKey, singular, fields, record, onClose }) {
    const { showAlert } = useAlert();
    const form = useForm(initialValues(fields, record));

    const change = (name, value) => {
        const data = { ...form.data, [name]: value };

        // Saat pindah dari teks berformat ke teks biasa, tag HTML ikut dibuang
        fields
            .filter((field) => field.typeFrom === name && resolveType(field, data) === 'text')
            .forEach((field) => {
                data[field.name] = toPlainText(data[field.name]);
            });

        form.setData(data);
    };

    const submit = (event) => {
        event.preventDefault();

        // File hanya bisa dikirim lewat POST, jadi method PUT dititipkan di _method
        form.transform((data) => (record ? { ...data, _method: 'put' } : data));
        form.post(
            record
                ? route(`portal.${resourceKey}.update`, record.id)
                : route(`portal.${resourceKey}.store`),
            {
                preserveScroll: true,
                onSuccess: () => {
                    showAlert(`${singular} berhasil disimpan.`, { type: 'success' });
                    onClose();
                },
            },
        );
    };

    return (
        <Dialog open onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-black/55 backdrop-blur-sm" aria-hidden="true" />
            <div className="fixed inset-0 flex justify-end">
                <DialogPanel className="flex h-full w-full max-w-lg flex-col bg-cafe-tertiary font-['Poppins',sans-serif] text-cafe-primary shadow-2xl dark:bg-cafe-dark-surface dark:text-cafe-dark-text sm:rounded-l-3xl">
                    <DialogTitle className={`${heading} px-6 py-5 text-2xl`}>
                        {record ? 'Ubah' : 'Tambah'} {singular.toLowerCase()}
                    </DialogTitle>
                    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
                        <div className="flex-1 space-y-5 overflow-y-auto px-6 pb-6">
                            {fields.filter((field) => record || !field.editOnly).map((field) => (
                                <FormField
                                    key={field.name}
                                    {...resolveField(field, form.data)}
                                    onChange={(value) => change(field.name, value)}
                                    errors={form.errors}
                                    currentImage={record?.image_url}
                                />
                            ))}
                        </div>
                        <div className="flex justify-end gap-3 border-t border-cafe-border px-6 py-4 dark:border-cafe-dark-border">
                            <button type="button" onClick={onClose} className={secondaryButton}>
                                Batal
                            </button>
                            <button type="submit" disabled={form.processing} className={primaryButton}>
                                {form.processing ? 'Menyimpan...' : 'Simpan'}
                            </button>
                        </div>
                    </form>
                </DialogPanel>
            </div>
        </Dialog>
    );
}

function DeleteDialog({ resourceKey, record, onClose }) {
    const { showAlert } = useAlert();
    const [processing, setProcessing] = useState(false);

    const destroy = () => {
        router.delete(route(`portal.${resourceKey}.destroy`, record.id), {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onSuccess: () => showAlert('Data berhasil dihapus.', { type: 'success' }),
            onError: (errors) => showAlert(errors.delete, { type: 'error' }),
            onFinish: onClose,
        });
    };

    return (
        <Dialog open onClose={onClose} className="relative z-50">
            <div className="fixed inset-0 bg-black/55 backdrop-blur-sm" aria-hidden="true" />
            <div className="fixed inset-0 flex items-center justify-center p-4">
                <DialogPanel className={`${card} w-full max-w-sm p-7 text-center text-cafe-primary dark:text-cafe-dark-text`}>
                    <DialogTitle className={`${heading} text-xl`}>Hapus data ini?</DialogTitle>
                    <p className={`mt-2 text-sm ${muted}`}>
                        {record.title ?? record.name} akan dihapus.
                    </p>
                    <div className="mt-6 flex justify-center gap-3">
                        <button type="button" onClick={onClose} className={secondaryButton}>
                            Batal
                        </button>
                        <button type="button" onClick={destroy} disabled={processing} className={primaryButton}>
                            Ya, hapus
                        </button>
                    </div>
                </DialogPanel>
            </div>
        </Dialog>
    );
}

function cellContent(field, record) {
    const value = record[field.name];

    if (field.type === 'image') {
        return record.image_url ? (
            <img src={record.image_url} alt="" className="h-12 w-12 rounded-xl object-cover" />
        ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-cafe-surface dark:bg-cafe-dark">
                <i className="fas fa-image text-cafe-earth" aria-hidden="true" />
            </span>
        );
    }

    if (field.type === 'checkbox') {
        return (
            <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${value ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-200' : 'bg-stone-200 text-stone-600 dark:bg-stone-700 dark:text-stone-300'}`}
            >
                {value ? 'Ya' : 'Tidak'}
            </span>
        );
    }

    if (field.type === 'select') {
        const selected = field.options.find((option) => String(option.value) === String(value));

        return selected?.label ?? field.emptyLabel;
    }

    if (field.name === 'icon') {
        return <i className={`fas ${value} text-lg text-cafe-earth dark:text-cafe-tan`} aria-label={value} />;
    }

    if (field.name === 'price') {
        return `¥${Number(value).toLocaleString('ja-JP')}`;
    }

    const text = resolveType(field, record) === 'richtext' ? toPlainText(value) : value;

    return <span className="line-clamp-2 break-all">{text}</span>;
}

function ResourceTable({ resourceKey, title, singular, description, fields, records }) {
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
    const columns = fields.filter((field) => field.column);

    const filtered = records.filter((record) =>
        columns.some((field) =>
            toPlainText(record[field.name])
                .toLowerCase()
                .includes(query.trim().toLowerCase()),
        ),
    );
    const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    const currentPage = Math.min(page, totalPages);
    const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

    return (
        <PortalLayout
            title={title}
            description={description}
            actions={
                <button type="button" onClick={() => setEditing({ record: null })} className={primaryButton}>
                    <i className="fas fa-plus" aria-hidden="true" />
                    Tambah {singular.toLowerCase()}
                </button>
            }
        >
            <div className={`${card} overflow-hidden`}>
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                    <input
                        type="search"
                        aria-label={`Cari ${title}`}
                        placeholder="Cari..."
                        value={query}
                        onChange={(event) => {
                            setQuery(event.target.value);
                            setPage(1);
                        }}
                        className={`${input} !mt-0 !w-full sm:!w-72`}
                    />
                    <span className={`text-sm ${muted}`}>{filtered.length} data</span>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-cafe-surface-soft text-xs uppercase tracking-wider text-cafe-earth dark:bg-cafe-dark-raised dark:text-cafe-tan">
                            <tr>
                                {columns.map((field) => (
                                    <th key={field.name} className="whitespace-nowrap px-5 py-3">
                                        {field.label}
                                    </th>
                                ))}
                                <th className="px-5 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-cafe-border/60 dark:divide-cafe-dark-border/50">
                            {visible.map((record) => (
                                <tr key={record.id} className="transition hover:bg-cafe-tertiary dark:hover:bg-cafe-dark-raised/50">
                                    {columns.map((field) => (
                                        <td key={field.name} className="px-5 py-3">
                                            {cellContent(field, record)}
                                        </td>
                                    ))}
                                    <td className="whitespace-nowrap px-5 py-3 text-right">
                                        <button
                                            type="button"
                                            aria-label="Ubah"
                                            onClick={() => setEditing({ record })}
                                            className="h-9 w-9 rounded-full text-cafe-earth hover:bg-cafe-surface dark:text-cafe-tan dark:hover:bg-cafe-dark"
                                        >
                                            <i className="fas fa-pen" aria-hidden="true" />
                                        </button>
                                        <button
                                            type="button"
                                            aria-label="Hapus"
                                            onClick={() => setDeleting(record)}
                                            className="h-9 w-9 rounded-full text-cafe-secondary hover:bg-cafe-selection dark:hover:bg-cafe-dark-selection"
                                        >
                                            <i className="fas fa-trash-alt" aria-hidden="true" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {visible.length === 0 && (
                    <p className={`px-5 py-14 text-center text-sm ${muted}`}>
                        {query ? 'Tidak ada data yang cocok.' : 'Belum ada data.'}
                    </p>
                )}

                {totalPages > 1 && (
                    <div className="flex items-center justify-end gap-3 border-t border-cafe-border/60 p-4 text-sm dark:border-cafe-dark-border/50">
                        <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)} className={secondaryButton}>
                            Sebelumnya
                        </button>
                        <span>
                            {currentPage} / {totalPages}
                        </span>
                        <button type="button" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)} className={secondaryButton}>
                            Berikutnya
                        </button>
                    </div>
                )}
            </div>

            {editing && (
                <RecordForm
                    resourceKey={resourceKey}
                    singular={singular}
                    fields={fields}
                    record={editing.record}
                    onClose={() => setEditing(null)}
                />
            )}
            {deleting && (
                <DeleteDialog
                    resourceKey={resourceKey}
                    record={deleting}
                    onClose={() => setDeleting(null)}
                />
            )}
        </PortalLayout>
    );
}

export default function Resource(props) {
    // key: reset pencarian dan form saat berpindah menu
    return <ResourceTable key={props.resourceKey} {...props} />;
}
