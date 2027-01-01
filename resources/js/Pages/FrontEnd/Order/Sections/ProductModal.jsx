import { useState } from 'react';
import Modal from '@/Components/FrontEnd/Modal';
import { formatPrice } from '@/Data/FrontEnd/menuData';
import QuantityStepper from './QuantityStepper';

const noteInput =
    'min-w-0 flex-1 rounded-xl border border-cafe-border bg-white px-3 py-2 text-sm text-cafe-primary focus:border-cafe-secondary focus:ring-cafe-secondary dark:border-cafe-dark-border dark:bg-cafe-dark dark:text-cafe-dark-text';

/** Menu tanpa varian diperlakukan sebagai satu pilihan. */
function buildOptions(product) {
    if (product.variants.length === 0) {
        return [{ id: null, label: null, price: product.price, stock: product.stock }];
    }

    return product.variants;
}

function buildRows(options, lines) {
    return options.flatMap((option) => {
        const ordered = lines.filter((line) => line.variantId === option.id);

        if (ordered.length > 0) {
            return ordered.map((line) => ({
                key: `line-${line.key}`,
                variantId: option.id,
                quantity: line.quantity,
                note: line.note,
            }));
        }

        // Menu tanpa varian langsung terisi 1 porsi
        const quantity = option.id === null && option.stock > 0 ? 1 : 0;

        return [{ key: `new-${option.id}`, variantId: option.id, quantity, note: '' }];
    });
}

export default function ProductModal({ product, lines, onClose, onSave }) {
    const options = buildOptions(product);
    const [rows, setRows] = useState(() => buildRows(options, lines));
    const [added, setAdded] = useState(0);

    const filled = rows.filter((row) => row.quantity > 0);
    const total = filled.reduce(
        (sum, row) => sum + row.quantity * options.find((option) => option.id === row.variantId).price,
        0,
    );

    function changeRow(key, change) {
        setRows((current) => current.map((row) => (row.key === key ? { ...row, ...change } : row)));
    }

    function addNoteRow(variantId) {
        setAdded(added + 1);
        setRows((current) => [
            ...current,
            { key: `extra-${added}`, variantId, quantity: 1, note: '' },
        ]);
    }

    function submit(event) {
        event.preventDefault();

        onSave(
            filled.map((row) => ({
                variantId: row.variantId,
                quantity: row.quantity,
                note: row.note.trim(),
            })),
        );
    }

    return (
        <Modal open onClose={onClose} title={product.title}>
            <form onSubmit={submit}>
                <div className="flex gap-4 pr-10">
                    {product.image && (
                        <img
                            src={product.image}
                            alt=""
                            className="h-20 w-20 shrink-0 rounded-2xl object-cover"
                        />
                    )}
                    <div>
                        <h2 className="font-['Playfair_Display',serif] text-2xl font-bold text-cafe-primary dark:text-cafe-dark-text">
                            {product.title}
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-[#777] dark:text-cafe-dark-muted">
                            {product.description}
                        </p>
                    </div>
                </div>

                <div className="mt-6 space-y-4">
                    {options.map((option) => {
                        const optionRows = rows.filter((row) => row.variantId === option.id);
                        const ordered = optionRows.reduce((sum, row) => sum + row.quantity, 0);
                        const name = option.label ? `${product.title} ${option.label}` : product.title;

                        return (
                            <fieldset
                                key={option.id ?? 'single'}
                                className={`rounded-2xl border p-4 transition ${ordered > 0 ? 'border-cafe-secondary bg-cafe-selection/40 dark:bg-cafe-dark-selection/40' : 'border-cafe-border dark:border-cafe-dark-border'}`}
                            >
                                <legend className="sr-only">{name}</legend>
                                <div className="flex items-baseline justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-cafe-primary dark:text-cafe-dark-text">
                                            {option.label ?? 'Jumlah'}
                                        </p>
                                        <p className="text-xs text-[#777] dark:text-cafe-dark-muted">
                                            {option.description && `${option.description} · `}
                                            {option.stock > 0 ? `Stok ${option.stock}` : 'Habis'}
                                        </p>
                                    </div>
                                    <strong className="text-sm text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                        {formatPrice(option.price)}
                                    </strong>
                                </div>

                                {optionRows.map((row) => (
                                    <div key={row.key} className="mt-3 flex items-center gap-3">
                                        <QuantityStepper
                                            value={row.quantity}
                                            label={name}
                                            canIncrease={ordered < option.stock}
                                            onChange={(quantity) => changeRow(row.key, { quantity })}
                                        />
                                        <input
                                            type="text"
                                            maxLength={200}
                                            value={row.note}
                                            onChange={(event) =>
                                                changeRow(row.key, { note: event.target.value })
                                            }
                                            placeholder="Catatan, misal: manis"
                                            aria-label={`Catatan untuk ${name}`}
                                            className={noteInput}
                                        />
                                    </div>
                                ))}

                                {ordered > 0 && ordered < option.stock && (
                                    <button
                                        type="button"
                                        onClick={() => addNoteRow(option.id)}
                                        className="mt-3 text-xs font-semibold text-cafe-secondary-dark hover:underline dark:text-cafe-secondary-light"
                                    >
                                        <i className="fas fa-plus mr-1.5" aria-hidden="true" />
                                        Porsi dengan catatan berbeda
                                    </button>
                                )}
                            </fieldset>
                        );
                    })}
                </div>

                <button
                    type="submit"
                    disabled={filled.length === 0 && lines.length === 0}
                    className="mt-6 w-full rounded-xl bg-cafe-secondary px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {filled.length > 0
                        ? `OK · ${formatPrice(total)}`
                        : lines.length > 0
                          ? 'Hapus dari keranjang'
                          : 'Tentukan jumlah'}
                </button>
            </form>
        </Modal>
    );
}
