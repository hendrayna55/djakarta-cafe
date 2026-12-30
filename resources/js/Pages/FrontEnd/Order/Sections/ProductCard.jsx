import ProductImage from './ProductImage';
import { formatPrice } from '@/Data/FrontEnd/menuData';

export default function ProductCard({ product, quantity, onSelect, view }) {
    const isList = view === 'list';

    return (
        <article
            className={`group flex h-full overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(39,30,20,0.07)] transition hover:-translate-y-1 hover:shadow-xl dark:bg-[#292d31] ${isList ? 'flex-row' : 'flex-col'}`}
        >
            <div className={`relative overflow-hidden ${isList ? 'w-28 shrink-0 sm:w-44' : ''}`}>
                <button
                    type="button"
                    onClick={() => onSelect(product)}
                    aria-label={`Select ${product.title}`}
                    className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8281a]"
                >
                    <ProductImage product={product} list={isList} />
                </button>
                {!isList && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-[#a93825]">
                        {product.label}
                    </span>
                )}
                {!isList && quantity > 0 && (
                    <span className="absolute right-3 top-3 rounded-full bg-[#1a1a1a] px-3 py-1 text-xs font-bold text-white">
                        {quantity} in cart
                    </span>
                )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                {isList && (
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#a93825] dark:text-[#ff887b]">
                        {product.label}
                        {quantity > 0 && ` · ${quantity} in cart`}
                    </p>
                )}
                <h3 className="font-['Playfair_Display',serif] text-lg font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                    <button
                        type="button"
                        onClick={() => onSelect(product)}
                        className="text-left hover:text-[#d5291b] dark:hover:text-[#ff887b]"
                    >
                        {product.title}
                    </button>
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-[#777] dark:text-[#c0c5ca]">
                    {product.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                    <strong className="text-lg font-bold text-[#d5291b] dark:text-[#ff887b]">
                        {product.variants?.length > 0 && (
                            <span className="mr-1 text-xs font-normal">From</span>
                        )}
                        {formatPrice(
                            product.variants?.length > 0
                                ? Math.min(...product.variants.map((variant) => variant.price))
                                : product.price,
                        )}
                    </strong>
                    <button
                        type="button"
                        onClick={() => onSelect(product)}
                        aria-label={
                            product.variants?.length > 0
                                ? `Choose options for ${product.title}`
                                : `Add ${product.title} to cart`
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-[#e8281a] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#bd1e13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8281a]"
                    >
                        <i className="fas fa-plus text-xs" aria-hidden="true" />
                        {product.variants?.length > 0 ? 'Choose' : 'Add'}
                    </button>
                </div>
            </div>
        </article>
    );
}
