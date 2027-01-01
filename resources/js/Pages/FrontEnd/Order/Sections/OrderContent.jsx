import { Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { useMenuData } from '@/Data/FrontEnd/menuData';
import { container } from '@/Layouts/FrontEnd/container';
import Cart from './Cart';
import ProductCatalog from './ProductCatalog';
import ProductModal from './ProductModal';

export default function OrderContent({ productId, existingOrder }) {
    const { menuItems } = useMenuData();
    const { setCartCount } = useHome();
    // Baris keranjang: satu per kombinasi produk, varian, dan catatan
    const [lines, setLines] = useState([]);
    const [openProductId, setOpenProductId] = useState(productId);
    const nextKey = useRef(0);

    const items = lines.flatMap((line) => {
        const product = menuItems.find((menu) => menu.id === line.productId);
        const variant = product?.variants.find((option) => option.id === line.variantId) ?? null;

        if (!product) {
            return [];
        }

        return [{ ...line, product, variant, price: variant ? variant.price : product.price }];
    });
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const openProduct = menuItems.find((menu) => menu.id === openProductId && menu.stock > 0);

    useEffect(() => {
        setCartCount(count);
    }, [count, setCartCount]);

    // Isi popup menggantikan seluruh baris produk tersebut
    function saveProduct(product, rows) {
        const saved = rows.map((row) => {
            nextKey.current += 1;

            return { ...row, key: nextKey.current, productId: product.id };
        });

        setLines((current) => [
            ...current.filter((line) => line.productId !== product.id),
            ...saved,
        ]);
        setOpenProductId(null);
    }

    function changeQuantity(key, quantity) {
        setLines((current) =>
            current
                .map((line) => (line.key === key ? { ...line, quantity } : line))
                .filter((line) => line.quantity > 0),
        );
    }

    return (
        <div id="hero" className="bg-cafe-surface pb-20 pt-10 dark:bg-cafe-dark">
            <div className={container}>
                {existingOrder && (
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cafe-border bg-cafe-selection px-5 py-4 text-sm text-cafe-primary dark:border-cafe-dark-border dark:bg-cafe-dark-selection dark:text-cafe-dark-text">
                        <p>
                            Menambah menu untuk pesanan <strong>{existingOrder.code}</strong>
                        </p>
                        <Link
                            href={route('order.show', existingOrder.token)}
                            className="font-semibold text-cafe-secondary-dark hover:underline dark:text-cafe-secondary-light"
                        >
                            <i className="fas fa-arrow-left mr-2" aria-hidden="true" />
                            Kembali ke pesanan
                        </Link>
                    </div>
                )}

                <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]">
                    <ProductCatalog
                        products={menuItems}
                        cartItems={items}
                        onSelect={(product) => setOpenProductId(product.id)}
                    />
                    <Cart
                        items={items}
                        total={total}
                        existingOrder={existingOrder}
                        onEdit={setOpenProductId}
                        onChangeQuantity={changeQuantity}
                    />
                </div>
            </div>

            {openProduct && (
                <ProductModal
                    key={openProduct.id}
                    product={openProduct}
                    lines={lines.filter((line) => line.productId === openProduct.id)}
                    onClose={() => setOpenProductId(null)}
                    onSave={(rows) => saveProduct(openProduct, rows)}
                />
            )}
        </div>
    );
}
