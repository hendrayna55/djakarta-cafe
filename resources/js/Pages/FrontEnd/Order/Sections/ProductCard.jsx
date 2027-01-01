import ProductImage from './ProductImage';
import { formatPrice } from '@/Data/FrontEnd/menuData';

export default function ProductCard({ product, quantity, onSelect, view }) {
    const isList = view === 'list';
    const soldOut = product.stock === 0;

    return (
        <article
            className={`group flex h-full overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_rgba(39,30,20,0.07)] transition hover:-translate-y-1 hover:shadow-xl dark:bg-cafe-dark-card ${isList ? 'flex-row' : 'flex-col'}`}
        >
            <div className={`relative overflow-hidden ${isList ? 'w-28 shrink-0 sm:w-44' : ''}`}>
                <button
                    type="button"
                    disabled={soldOut}
                    onClick={() => onSelect(product)}
                    aria-label={`Pilih ${product.title}`}
                    className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-cafe-secondary disabled:opacity-50 disabled:grayscale"
                >
                    <ProductImage product={product} list={isList} />
                </button>
                {!isList && (
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-cafe-secondary-dark">
                        {product.label}
                    </span>
                )}
                {!isList && quantity > 0 && (
                    <span className="absolute right-3 top-3 rounded-full bg-cafe-primary px-3 py-1 text-xs font-bold text-white">
                        {quantity} di keranjang
                    </span>
                )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                {isList && (
                    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        {product.label}
                        {quantity > 0 && ` · ${quantity} di keranjang`}
                    </p>
                )}
                <h3 className="font-['Playfair_Display',serif] text-lg font-bold text-cafe-primary dark:text-cafe-dark-text">
                    <button
                        type="button"
                        disabled={soldOut}
                        onClick={() => onSelect(product)}
                        className="text-left hover:text-cafe-secondary-dark dark:hover:text-cafe-secondary-light"
                    >
                        {product.title}
                    </button>
                </h3>
                {product.rating && (
                    <p className="mt-1 text-xs text-[#777] dark:text-cafe-dark-muted">
                        <i className="fas fa-star mr-1 text-amber-500" aria-hidden="true" />
                        <span className="sr-only">Rating </span>
                        {product.rating} ({product.ratingCount} penilaian)
                    </p>
                )}
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-[#777] dark:text-cafe-dark-muted">
                    {product.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                    <strong className="text-lg font-bold text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        {product.variants?.length > 0 && (
                            <span className="mr-1 text-xs font-normal">Mulai</span>
                        )}
                        {formatPrice(
                            product.variants?.length > 0
                                ? Math.min(...product.variants.map((variant) => variant.price))
                                : product.price,
                        )}
                    </strong>
                    <button
                        type="button"
                        disabled={soldOut}
                        onClick={() => onSelect(product)}
                        aria-label={
                            product.variants?.length > 0
                                ? `Pilih varian ${product.title}`
                                : `Tambah ${product.title} ke keranjang`
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-cafe-secondary px-4 py-2 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cafe-secondary disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {!soldOut && <i className="fas fa-plus text-xs" aria-hidden="true" />}
                        {soldOut ? 'Habis' : product.variants?.length > 0 ? 'Pilih' : 'Tambah'}
                    </button>
                </div>
            </div>
        </article>
    );
}
