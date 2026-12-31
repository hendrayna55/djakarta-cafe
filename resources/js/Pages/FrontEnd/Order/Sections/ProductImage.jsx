export default function ProductImage({ product, compact = false, list = false }) {
    const size = compact
        ? 'h-16 w-16 shrink-0 rounded-xl'
        : list
          ? 'h-full min-h-[150px] w-full'
          : 'h-44 w-full';

    if (product.image) {
        return <img src={product.image} alt="" className={`${size} object-cover`} />;
    }

    return (
        <div
            aria-hidden="true"
            className={`${size} flex items-center justify-center bg-cafe-surface text-cafe-earth dark:bg-cafe-dark-selection dark:text-cafe-tan`}
        >
            <i className={`fas ${product.icon} ${compact ? 'text-2xl' : 'text-5xl'}`} />
        </div>
    );
}
