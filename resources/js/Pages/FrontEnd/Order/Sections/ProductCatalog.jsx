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
                    <p className="font-['Dancing_Script',cursive] text-xl text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        Made for every craving
                    </p>
                    <h1
                        id="menu-heading"
                        className="mt-1 font-['Playfair_Display',serif] text-3xl font-bold text-cafe-primary dark:text-cafe-dark-text"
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
                        className="w-full rounded-full border border-[#e7ded5] bg-white py-3 pl-11 pr-4 text-sm text-cafe-primary focus:border-cafe-secondary focus:ring-cafe-secondary dark:border-cafe-dark-border dark:bg-cafe-dark-card dark:text-white dark:placeholder:text-cafe-dark-muted"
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
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${category === item.id ? 'border-cafe-secondary bg-cafe-secondary text-white' : 'border-cafe-border bg-white text-[#555] hover:border-cafe-secondary hover:text-cafe-secondary-dark dark:border-cafe-dark-border dark:bg-cafe-dark-card dark:text-cafe-dark-text dark:hover:text-cafe-secondary-light'}`}
                    >
                        <i className={`fas ${item.icon} text-xs`} aria-hidden="true" />
                        {item.label}
                    </button>
                ))}
            </div>
            <div className="mb-4 mt-7 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#777] dark:text-cafe-dark-muted" aria-live="polite">
                    {visibleProducts.length > 0
                        ? `Showing ${startIndex + 1}–${startIndex + pageProducts.length} of ${visibleProducts.length} items`
                        : 'No items available'}
                </p>
                <div
                    role="group"
                    aria-label="Product display"
                    className="flex rounded-lg border border-cafe-border bg-white p-1 dark:border-cafe-dark-border dark:bg-cafe-dark-card"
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
                            className={`flex h-9 w-9 items-center justify-center rounded-md transition ${view === option.id ? 'bg-cafe-secondary text-white' : 'text-[#777] hover:text-cafe-secondary-dark dark:text-cafe-dark-muted dark:hover:text-cafe-secondary-light'}`}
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
                                className="rounded-lg border border-cafe-border bg-white px-4 py-2 text-sm font-semibold text-[#555] disabled:cursor-not-allowed disabled:opacity-40 dark:border-cafe-dark-border dark:bg-cafe-dark-card dark:text-cafe-dark-text"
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
                                        className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold ${pageNumber === currentPage ? 'bg-cafe-secondary text-white' : 'border border-cafe-border bg-white text-[#555] dark:border-cafe-dark-border dark:bg-cafe-dark-card dark:text-cafe-dark-text'}`}
                                    >
                                        {pageNumber}
                                    </button>
                                ),
                            )}
                            <button
                                type="button"
                                disabled={currentPage === totalPages}
                                onClick={() => setPage(currentPage + 1)}
                                className="rounded-lg border border-cafe-border bg-white px-4 py-2 text-sm font-semibold text-[#555] disabled:cursor-not-allowed disabled:opacity-40 dark:border-cafe-dark-border dark:bg-cafe-dark-card dark:text-cafe-dark-text"
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </>
            ) : (
                <div className="rounded-2xl border border-dashed border-[#d8cdc1] px-6 py-14 text-center dark:border-cafe-dark-border">
                    <p className="font-semibold text-cafe-primary dark:text-cafe-dark-text">
                        No items found
                    </p>
                    <p className="mt-2 text-sm text-[#777] dark:text-cafe-dark-muted">
                        Try another search or category.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            changeQuery('');
                            changeCategory('all');
                        }}
                        className="mt-4 text-sm font-semibold text-cafe-secondary-dark underline dark:text-cafe-secondary-light"
                    >
                        Show all items
                    </button>
                </div>
            )}
        </section>
    );
}
