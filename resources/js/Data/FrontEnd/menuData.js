import { usePage } from '@inertiajs/react';

const emptyContent = { categories: [], menuItems: [] };

/** Data menu berasal dari database (lihat app/Support/LandingContent.php). */
export function useMenuData() {
    const { categories, menuItems } = usePage().props.content ?? emptyContent;

    return {
        menuItems,
        categories: [{ id: 'all', label: 'Semua Menu' }, ...categories],
    };
}

const currencyFormatter = new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
});

export function formatPrice(price) {
    return currencyFormatter.format(price);
}
