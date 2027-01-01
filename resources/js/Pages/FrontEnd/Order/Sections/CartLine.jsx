import { formatPrice } from '@/Data/FrontEnd/menuData';
import ProductImage from './ProductImage';
import QuantityStepper from './QuantityStepper';

export default function CartLine({ item, onEdit, onChangeQuantity }) {
    const { product, variant } = item;
    const name = variant ? `${product.title} ${variant.label}` : product.title;
    const stock = variant ? variant.stock : product.stock;

    return (
        <li className="flex gap-3">
            <ProductImage product={product} compact />
            <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-2">
                    <button
                        type="button"
                        onClick={() => onEdit(product.id)}
                        aria-label={`Ubah ${name}`}
                        className="min-w-0 text-left text-sm font-semibold text-cafe-primary hover:text-cafe-secondary-dark dark:text-cafe-dark-text dark:hover:text-cafe-secondary-light"
                    >
                        {product.title}
                        <i className="fas fa-pen ml-2 text-[0.65rem] opacity-60" aria-hidden="true" />
                        {variant && (
                            <span className="mt-1 block text-xs font-normal text-[#777] dark:text-cafe-dark-muted">
                                {variant.label}
                            </span>
                        )}
                        {item.note && (
                            <span className="mt-0.5 block text-xs font-normal italic text-[#777] dark:text-cafe-dark-muted">
                                Catatan: {item.note}
                            </span>
                        )}
                    </button>
                    <button
                        type="button"
                        onClick={() => onChangeQuantity(item.key, 0)}
                        aria-label={`Hapus ${name} dari keranjang`}
                        className="self-start text-[#888] hover:text-cafe-secondary-dark dark:text-cafe-dark-muted"
                    >
                        <i className="fas fa-times" aria-hidden="true" />
                    </button>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2">
                    <QuantityStepper
                        value={item.quantity}
                        label={name}
                        canIncrease={item.quantity < stock}
                        onChange={(quantity) => onChangeQuantity(item.key, quantity)}
                    />
                    <strong className="text-sm text-cafe-primary dark:text-cafe-dark-text">
                        {formatPrice(item.price * item.quantity)}
                    </strong>
                </div>
            </div>
        </li>
    );
}
