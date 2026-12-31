import { useEffect, useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { container } from '@/Layouts/FrontEnd/container';
import Cart from './Cart';
import ProductCatalog from './ProductCatalog';
import VariantPicker from './VariantPicker';
import { menuItems } from '@/Data/FrontEnd/menuData';

export default function OrderContent() {
    const [cartItems, setCartItems] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [selectedVariantId, setSelectedVariantId] = useState('');
    const { setCartCount } = useHome();

    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    useEffect(() => {
        setCartCount(count);
    }, [count, setCartCount]);

    function addToCart(product, variant = null) {
        const key = JSON.stringify([product.id, variant?.id ?? null]);
        setCartItems((current) => {
            const existing = current.find((item) => item.key === key);
            if (existing) {
                return current.map((item) =>
                    item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
                );
            }
            return [
                ...current,
                {
                    ...product,
                    key,
                    variant,
                    price: variant ? variant.price : product.price,
                    quantity: 1,
                },
            ];
        });
    }

    function changeQuantity(key, change) {
        setCartItems((current) =>
            current
                .map((item) =>
                    item.key === key ? { ...item, quantity: item.quantity + change } : item,
                )
                .filter((item) => item.quantity > 0),
        );
    }

    function selectProduct(product) {
        if (!product.variants?.length) {
            addToCart(product);
            return;
        }
        setSelectedVariantId('');
        setSelectedProduct(product);
    }

    function addSelectedVariant(event) {
        event.preventDefault();
        const variant = selectedProduct?.variants.find((option) => option.id === selectedVariantId);
        if (!selectedProduct || !variant) {
            throw new Error('A product variant must be selected before adding it to the cart.');
        }
        addToCart(selectedProduct, variant);
        setSelectedProduct(null);
    }

    return (
        <div id="hero" className="bg-cafe-surface pb-20 pt-10 dark:bg-cafe-dark">
            <div
                className={`${container} grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_360px]`}
            >
                <ProductCatalog
                    products={menuItems}
                    cartItems={cartItems}
                    onSelect={selectProduct}
                />
                <Cart items={cartItems} total={total} onChangeQuantity={changeQuantity} />
            </div>
            <VariantPicker
                product={selectedProduct}
                selectedVariantId={selectedVariantId}
                onSelect={setSelectedVariantId}
                onClose={() => setSelectedProduct(null)}
                onAdd={addSelectedVariant}
            />
        </div>
    );
}
