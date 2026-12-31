import Modal from '@/Components/FrontEnd/Modal';
import { formatPrice } from '@/Data/FrontEnd/menuData';

export default function VariantPicker({ product, selectedVariantId, onSelect, onClose, onAdd }) {
    const selectedVariant = product?.variants.find((variant) => variant.id === selectedVariantId);

    return (
        <Modal
            open={product !== null}
            onClose={onClose}
            title={product?.title || 'Choose an option'}
        >
            {product && (
                <form onSubmit={onAdd}>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        Customize your order
                    </p>
                    <h2 className="mt-2 pr-10 font-['Playfair_Display',serif] text-2xl font-bold text-cafe-primary dark:text-cafe-dark-text">
                        {product.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#777] dark:text-cafe-dark-muted">
                        {product.description}
                    </p>
                    <fieldset className="mt-6">
                        <legend className="mb-3 text-sm font-semibold text-cafe-primary dark:text-cafe-dark-text">
                            Choose {product.variantLabel.toLowerCase()}
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {product.variants.map((variant) => (
                                <label
                                    key={variant.id}
                                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 text-sm transition ${selectedVariantId === variant.id ? 'border-cafe-secondary bg-cafe-selection dark:bg-cafe-dark-selection' : 'border-cafe-border dark:border-cafe-dark-border'}`}
                                >
                                    <span className="flex items-center gap-2 font-semibold">
                                        <input
                                            type="radio"
                                            name="product-variant"
                                            value={variant.id}
                                            checked={selectedVariantId === variant.id}
                                            onChange={() => onSelect(variant.id)}
                                            required
                                            className="border-[#aaa] text-cafe-secondary-dark focus:ring-cafe-secondary"
                                        />
                                        {variant.label}
                                    </span>
                                    <span>{formatPrice(variant.price)}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                    <button
                        type="submit"
                        disabled={!selectedVariant}
                        className="mt-6 w-full rounded-xl bg-cafe-secondary px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {selectedVariant
                            ? `Add to cart · ${formatPrice(selectedVariant.price)}`
                            : 'Choose an option'}
                    </button>
                </form>
            )}
        </Modal>
    );
}
