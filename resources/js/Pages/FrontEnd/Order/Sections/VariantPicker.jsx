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
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#d5291b] dark:text-[#ff887b]">
                        Customize your order
                    </p>
                    <h2 className="mt-2 pr-10 font-['Playfair_Display',serif] text-2xl font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                        {product.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#777] dark:text-[#c0c5ca]">
                        {product.description}
                    </p>
                    <fieldset className="mt-6">
                        <legend className="mb-3 text-sm font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                            Choose {product.variantLabel.toLowerCase()}
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                            {product.variants.map((variant) => (
                                <label
                                    key={variant.id}
                                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-4 text-sm transition ${selectedVariantId === variant.id ? 'border-[#e8281a] bg-[#fff1e9] dark:bg-[#49372e]' : 'border-[#e8e1da] dark:border-[#535960]'}`}
                                >
                                    <span className="flex items-center gap-2 font-semibold">
                                        <input
                                            type="radio"
                                            name="product-variant"
                                            value={variant.id}
                                            checked={selectedVariantId === variant.id}
                                            onChange={() => onSelect(variant.id)}
                                            required
                                            className="border-[#aaa] text-[#e8281a] focus:ring-[#e8281a]"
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
                        className="mt-6 w-full rounded-xl bg-[#e8281a] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#bd1e13] disabled:cursor-not-allowed disabled:opacity-50"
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
