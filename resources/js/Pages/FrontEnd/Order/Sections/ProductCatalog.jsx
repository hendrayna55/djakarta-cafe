import { useState } from 'react';
import ProductCard from './ProductCard';
import { categories } from '@/Data/FrontEnd/menuData';

const ITEMS_PER_PAGE = 6;

export default function ProductCatalog({ products, cartItems, onSelect }) {
    const [category, setCategory] = useState('all');
    const [query, setQuery] = useState('');
    const [page, setPage] = useState(1);
    const [view, setView] = useState('grid');

    const visibleProducts = products.filter((product) => {
        const matchesCategory = category === 'all' || product.category === category;
        const matchesQuery = `${product.title} ${product.label}`
            .toLowerCase()
            .includes(query.trim().toLowerCase());
        return matchesCategory && matchesQuery;
    });
    const totalPages = Math.ceil(visibleProducts.length / ITEMS_PER_PAGE);
    const currentPage = Math.min(page, Math.max(totalPages, 1));
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const pageProducts = visibleProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    function changeCategory(nextCategory) {
        setCategory(nextCategory);
        setPage(1);
    }

    function changeQuery(nextQuery) {
        setQuery(nextQuery);
        setPage(1);
    }

    return (
        <section aria-labelledby="menu-heading">
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="font-['Dancing_Script',cursive] text-xl text-[#d5291b] dark:text-[#ff887b]">
                        Made for every craving
                    </p>
                    <h1
                        id="menu-heading"
                        className="mt-1 font-['Playfair_Display',serif] text-3xl font-bold text-[#1a1a1a] dark:text-[#f5f2ee]"
                    >
                        Explore the menu
                    </h1>
                </div>
                <label className="relative block w-full sm:w-64">
                    <span className="sr-only">Search menu</span>
                    <i
                        className="fas fa-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#888]"
                        aria-hidden="true"
                    />
                    <input
                        id="order-search"
                        type="search"
                        value={query}
                        onChange={(event) => changeQuery(event.target.value)}
                        placeholder="Search menu..."
                        className="w-full rounded-full border border-[#e7ded5] bg-white py-3 pl-11 pr-4 text-sm text-[#1a1a1a] focus:border-[#e8281a] focus:ring-[#e8281a] dark:border-[#535960] dark:bg-[#292d31] dark:text-white dark:placeholder:text-[#bfc4c9]"
                    />
                </label>
            </div>
            <div aria-label="Menu categories" className="mt-6 flex flex-wrap gap-2">
                {categories.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => changeCategory(item.id)}
                        aria-pressed={category === item.id}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${category === item.id ? 'border-[#e8281a] bg-[#e8281a] text-white' : 'border-[#e8e1da] bg-white text-[#555] hover:border-[#e8281a] hover:text-[#d5291b] dark:border-[#535960] dark:bg-[#292d31] dark:text-[#e8e4df] dark:hover:text-[#ff887b]'}`}
                    >
                        <i className={`fas ${item.icon} text-xs`} aria-hidden="true" />
                        {item.label}
                    </button>
                ))}
            </div>
            <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#777] dark:text-[#c0c5ca]" aria-live="polite">
                    {visibleProducts.length > 0
                        ? `Showing ${startIndex + 1}–${startIndex + pageProducts.length} of ${visibleProducts.length} items`
                        : 'No items available'}
                </p>
                <div
                    role="group"
                    aria-label="Product display"
                    className="flex rounded-lg border border-[#e8e1da] bg-white p-1 dark:border-[#535960] dark:bg-[#292d31]"
                >
                    {[
                        { id: 'grid', label: 'Grid view', icon: 'fa-th-large' },
                        { id: 'list', label: 'List view', icon: 'fa-list' },
                    ].map((option) => (
                        <button
                            key={option.id}
                            type="button"
                            aria-label={option.label}
                            aria-pressed={view === option.id}
                            onClick={() => setView(option.id)}
                            className={`flex h-9 w-9 items-center justify-center rounded-md transition ${view === option.id ? 'bg-[#e8281a] text-white' : 'text-[#777] hover:text-[#d5291b] dark:text-[#c0c5ca] dark:hover:text-[#ff887b]'}`}
                        >
                            <i className={`fas ${option.icon}`} aria-hidden="true" />
                        </button>
                    ))}
                </div>
            </div>
            {visibleProducts.length > 0 ? (
                <>
                    <div
                        className={`grid gap-5 ${view === 'grid' ? 'sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}
                    >
                        {pageProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                quantity={cartItems
                                    .filter((item) => item.id === product.id)
                                    .reduce((sum, item) => sum + item.quantity, 0)}
                                onSelect={onSelect}
                                view={view}
                            />
                        ))}
                    </div>
                    {totalPages > 1 && (
                        <nav
                            aria-label="Product pages"
                            className="mt-8 flex flex-wrap items-center justify-center gap-2"
                        >
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() => setPage(currentPage - 1)}
                                className="rounded-lg border border-[#e8e1da] bg-white px-4 py-2 text-sm font-semibold text-[#555] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#535960] dark:bg-[#292d31] dark:text-[#e8e4df]"
                            >
                                Previous
                            </button>
                            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                                (pageNumber) => (
                                    <button
                                        key={pageNumber}
                                        type="button"
                                        aria-label={`Page ${pageNumber}`}
                                        aria-current={
                                            pageNumber === currentPage ? 'page' : undefined
                                        }
                                        onClick={() => setPage(pageNumber)}
                                        className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold ${pageNumber === currentPage ? 'bg-[#e8281a] text-white' : 'border border-[#e8e1da] bg-white text-[#555] dark:border-[#535960] dark:bg-[#292d31] dark:text-[#e8e4df]'}`}
                                    >
                                        {pageNumber}
                                    </button>
                                ),
                            )}
                            <button
                                type="button"
                                disabled={currentPage === totalPages}
                                onClick={() => setPage(currentPage + 1)}
                                className="rounded-lg border border-[#e8e1da] bg-white px-4 py-2 text-sm font-semibold text-[#555] disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#535960] dark:bg-[#292d31] dark:text-[#e8e4df]"
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </>
            ) : (
                <div className="rounded-2xl border border-dashed border-[#d8cdc1] px-6 py-14 text-center dark:border-[#535960]">
                    <p className="font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                        No items found
                    </p>
                    <p className="mt-2 text-sm text-[#777] dark:text-[#c0c5ca]">
                        Try another search or category.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            changeQuery('');
                            changeCategory('all');
                        }}
                        className="mt-4 text-sm font-semibold text-[#d5291b] underline dark:text-[#ff887b]"
                    >
                        Show all items
                    </button>
                </div>
            )}
        </section>
    );
}
