import { useEffect, useState } from 'react';
import RichTextEditor from './RichTextEditor';
import { input, muted, secondaryButton } from './styles';

function ErrorText({ message }) {
    if (!message) {
        return null;
    }

    return (
        <p role="alert" className="mt-1.5 text-xs font-medium text-cafe-secondary-dark dark:text-cafe-secondary-light">
            {message}
        </p>
    );
}

function ImageInput({ field, value, onChange, currentImage }) {
    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (!value) {
            setPreview(null);
            return undefined;
        }

        const url = URL.createObjectURL(value);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [value]);

    const source = preview ?? currentImage;

    return (
        <label className="mt-1.5 flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-cafe-border p-3 transition hover:border-cafe-secondary dark:border-cafe-dark-border">
            {source ? (
                <img src={source} alt="" className="h-20 w-20 rounded-xl object-cover" />
            ) : (
                <span className="flex h-20 w-20 items-center justify-center rounded-xl bg-cafe-surface text-2xl text-cafe-earth dark:bg-cafe-dark">
                    <i className="fas fa-image" aria-hidden="true" />
                </span>
            )}
            <span className="min-w-0 text-sm">
                <span className="block font-semibold">
                    {source ? 'Ganti gambar' : 'Pilih gambar'}
                </span>
                <span className={`block truncate text-xs ${muted}`}>
                    {value?.name ?? field.help ?? 'JPG, PNG, atau WebP. Maksimal 2 MB.'}
                </span>
            </span>
            <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => onChange(event.target.files[0] ?? null)}
            />
        </label>
    );
}

function VariantsInput({ value, onChange, errors }) {
    const change = (index, key, nextValue) => {
        onChange(
            value.map((variant, position) =>
                position === index ? { ...variant, [key]: nextValue } : variant,
            ),
        );
    };

    return (
        <div className="mt-1.5 space-y-3">
            {value.map((variant, index) => (
                <div key={index} className="rounded-2xl border border-cafe-border p-3 dark:border-cafe-dark-border">
                    <div className="flex items-end gap-2">
                        <input
                            aria-label={`Nama varian ${index + 1}`}
                            placeholder="Nama (Panas, Besar, ...)"
                            value={variant.label}
                            onChange={(event) => change(index, 'label', event.target.value)}
                            className={`${input} !mt-0 flex-1`}
                        />
                        <button
                            type="button"
                            aria-label={`Hapus varian ${index + 1}`}
                            onClick={() => onChange(value.filter((_, position) => position !== index))}
                            className="h-[42px] w-[42px] shrink-0 rounded-full text-cafe-secondary hover:bg-cafe-selection dark:hover:bg-cafe-dark-selection"
                        >
                            <i className="fas fa-trash-alt" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        <input
                            aria-label={`Harga varian ${index + 1}`}
                            type="number"
                            min="0"
                            placeholder="Harga ¥"
                            value={variant.price}
                            onChange={(event) => change(index, 'price', event.target.value)}
                            className={input}
                        />
                        <input
                            aria-label={`Stok varian ${index + 1}`}
                            type="number"
                            min="0"
                            placeholder="Stok"
                            value={variant.stock}
                            onChange={(event) => change(index, 'stock', event.target.value)}
                            className={input}
                        />
                    </div>
                    <input
                        aria-label={`Deskripsi varian ${index + 1}`}
                        placeholder="Deskripsi (opsional)"
                        value={variant.description}
                        onChange={(event) => change(index, 'description', event.target.value)}
                        className={input}
                    />
                    <ErrorText
                        message={['label', 'price', 'stock', 'description']
                            .map((key) => errors[`variants.${index}.${key}`])
                            .find(Boolean)}
                    />
                </div>
            ))}
            <button
                type="button"
                onClick={() =>
                    onChange([...value, { label: '', price: '', stock: '', description: '' }])
                }
                className={secondaryButton}
            >
                <i className="fas fa-plus" aria-hidden="true" />
                Tambah varian
            </button>
        </div>
    );
}

export default function FormField({ field, value, onChange, errors = {}, currentImage }) {
    const { name, label, type, help, options, rows, step, disabled } = field;

    if (type === 'checkbox') {
        return (
            <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold">
                <input
                    type="checkbox"
                    checked={Boolean(value)}
                    onChange={(event) => onChange(event.target.checked)}
                    className="h-5 w-5 rounded-md border-cafe-border text-cafe-secondary focus:ring-cafe-secondary"
                />
                {label}
            </label>
        );
    }

    let control;

    if (type === 'image') {
        control = (
            <ImageInput field={field} value={value} onChange={onChange} currentImage={currentImage} />
        );
    } else if (type === 'variants') {
        control = <VariantsInput value={value} onChange={onChange} errors={errors} />;
    } else if (type === 'richtext') {
        control = <RichTextEditor label={label} value={value} onChange={onChange} />;
    } else if (type === 'textarea') {
        control = (
            <textarea
                id={name}
                rows={rows ?? 3}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className={input}
            />
        );
    } else if (type === 'select') {
        control = (
            <select
                id={name}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className={input}
            >
                <option value="">Pilih...</option>
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        );
    } else {
        control = (
            <input
                id={name}
                type={type}
                autoComplete={type === 'password' ? 'new-password' : undefined}
                step={step}
                value={value}
                disabled={disabled}
                onChange={(event) => onChange(event.target.value)}
                className={`${input} disabled:opacity-60`}
            />
        );
    }

    return (
        <div className={type === 'richtext' ? 'col-span-full' : undefined}>
            <label htmlFor={name} className="text-sm font-semibold">
                {label}
            </label>
            {control}
            {help && type !== 'image' && <p className={`mt-1 text-xs ${muted}`}>{help}</p>}
            <ErrorText message={errors[name]} />
        </div>
    );
}
