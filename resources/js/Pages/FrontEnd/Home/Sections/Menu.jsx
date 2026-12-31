import { useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { container, Heading, Modal, redButton, section } from './Shared';
import { menuItems } from '@/Data/FrontEnd/menuData';
import { categories } from './Category';

export default function Menu() {
    const { category, setCategory, search, setSearch, setCartCount } = useHome();
    const [selected, setSelected] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [favorites, setFavorites] = useState([]);
    const visible = menuItems.filter(
        (item) =>
            item.featured &&
            (category === 'all' || item.category === category) &&
            `${item.title} ${item.label} ${item.description}`
                .toLowerCase()
                .includes(search.toLowerCase()),
    );
    const open = (item) => {
        setSelected(item);
        setQuantity(1);
    };
    return (
        <section id="menu" className={`${section} bg-cafe-surface dark:bg-cafe-dark-surface`}>
            <div className={container}>
                <Heading
                    eyebrow="Dari menu"
                    description="Menu, harga, foto, dan penilaian berikut masih berupa data contoh."
                >
                    Pilihan untuk dinikmati
                </Heading>
                <div className="mb-6 flex flex-wrap justify-center gap-1.5">
                    {categories.map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => {
                                setCategory(id);
                                setSearch('');
                            }}
                            aria-pressed={category === id && !search}
                            className={`rounded-full border-2 px-5 py-2 text-[0.84rem] font-semibold transition ${category === id && !search ? 'border-cafe-secondary bg-cafe-secondary text-white shadow-[0_5px_18px_rgba(223,34,40,0.24)]' : 'border-cafe-border bg-white text-[#66594d] hover:border-cafe-secondary hover:bg-cafe-secondary hover:text-white dark:border-cafe-dark-border dark:bg-cafe-dark-card dark:text-cafe-dark-text dark:hover:border-cafe-secondary dark:hover:bg-cafe-secondary'}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                {search && (
                    <p className="mb-5 text-center text-sm">
                        Hasil untuk “{search}”{' '}
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            className="ml-2 text-cafe-secondary-dark underline dark:text-cafe-secondary-light"
                        >
                            Hapus
                        </button>
                    </p>
                )}
                {visible.length === 0 && (
                    <p className="py-10 text-center text-gray-500 dark:text-cafe-dark-muted">
                        Menu tidak ditemukan.
                    </p>
                )}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((item) => (
                        <article
                            key={item.title}
                            className="group overflow-hidden rounded-[18px] bg-white shadow-[0_4px_22px_rgba(77,48,4,0.08)] transition hover:-translate-y-2 hover:shadow-xl dark:bg-cafe-dark-card"
                        >
                            <div className="relative overflow-hidden">
                                <button
                                    type="button"
                                    onClick={() => open(item)}
                                    className="block w-full"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-[215px] w-full object-cover transition duration-500 group-hover:scale-[1.09]"
                                    />
                                </button>
                                <button
                                    type="button"
                                    aria-label={`${favorites.includes(item.title) ? 'Remove' : 'Add'} ${item.title} ${favorites.includes(item.title) ? 'from' : 'to'} favorites`}
                                    aria-pressed={favorites.includes(item.title)}
                                    onClick={() =>
                                        setFavorites((current) =>
                                            current.includes(item.title)
                                                ? current.filter((title) => title !== item.title)
                                                : [...current, item.title],
                                        )
                                    }
                                    className={`absolute right-[13px] top-[13px] h-[33px] w-[33px] rounded-full bg-white shadow ${favorites.includes(item.title) ? 'text-cafe-secondary-dark' : 'text-[#ccc]'}`}
                                >
                                    <i
                                        className={`${favorites.includes(item.title) ? 'fas' : 'far'} fa-heart`}
                                    />
                                </button>
                            </div>
                            <div className="p-[18px]">
                                <p className="mb-[5px] text-[0.7rem] font-semibold uppercase tracking-wider text-cafe-earth dark:text-cafe-tan">
                                    {item.label}
                                </p>
                                <h3 className="mb-[5px] font-['Playfair_Display',serif] text-[1.05rem] font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {item.title}
                                </h3>
                                <p className="mb-[13px] text-[0.78rem] leading-normal text-[#aaa] dark:text-cafe-dark-muted">
                                    {item.description}
                                </p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <strong className="font-['Playfair_Display',serif] text-xl font-extrabold text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                            ¥{item.price.toLocaleString('ja-JP')}
                                        </strong>{' '}
                                        {item.old && (
                                            <del className="text-xs text-[#ccc]">
                                                ¥{item.old.toLocaleString('ja-JP')}
                                            </del>
                                        )}
                                        <p className="text-[0.73rem] text-cafe-earth dark:text-cafe-tan">
                                            ★★★★★{' '}
                                            <span className="text-[#bbb]">({item.reviews})</span>
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => open(item)}
                                        aria-label={`View ${item.title}`}
                                        className="h-9 w-9 rounded-full bg-gradient-to-br from-cafe-secondary to-cafe-secondary-dark text-white shadow-[0_4px_11px_rgba(223,34,40,0.28)]"
                                    >
                                        <i className="fas fa-plus" />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
                <div className="mt-12 text-center">
                    <a
                        href="#menu"
                        className={redButton}
                        onClick={() => {
                            setCategory('all');
                            setSearch('');
                        }}
                    >
                        <i className="fas fa-th-large" />
                        Lihat semua pilihan unggulan
                    </a>
                </div>
                <Modal
                    open={selected !== null}
                    onClose={() => setSelected(null)}
                    title={selected?.title || 'Menu details'}
                    variant="menu"
                >
                    {selected && (
                        <div className="grid max-h-[88vh] overflow-y-auto sm:grid-cols-[44%_56%]">
                            <img
                                className="h-56 w-full object-cover sm:h-full sm:min-h-[400px]"
                                src={selected.image}
                                alt={selected.title}
                            />
                            <div className="px-[30px] py-[34px]">
                                <p className="mb-[7px] text-[0.7rem] font-bold uppercase tracking-wider text-cafe-earth dark:text-cafe-tan">
                                    {selected.label}
                                </p>
                                <h2 className="mb-[9px] pr-8 font-['Playfair_Display',serif] text-[1.7rem] font-black text-cafe-primary dark:text-cafe-dark-text">
                                    {selected.title}
                                </h2>
                                <p className="mb-[14px] text-[0.88rem] text-cafe-earth dark:text-cafe-tan">
                                    ★★★★★{' '}
                                    <span className="text-[0.78rem] text-[#bbb]">
                                        {selected.rating} ({selected.reviews} reviews)
                                    </span>
                                </p>
                                <p className="mb-[18px] text-[0.88rem] leading-[1.8] text-[#777] dark:text-cafe-dark-muted">
                                    {selected.description}
                                </p>
                                <p className="mb-[14px] font-['Playfair_Display',serif] text-[1.9rem] font-black text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                    ¥{selected.price.toLocaleString('ja-JP')}{' '}
                                    {selected.old && (
                                        <del className="text-[0.95rem] font-normal text-[#ccc]">
                                            ¥{selected.old.toLocaleString('ja-JP')}
                                        </del>
                                    )}
                                </p>
                                <div className="mb-5 flex flex-wrap gap-3">
                                    {[
                                        [`${selected.calories} kcal`, 'Calories'],
                                        [`${selected.time} min`, 'Prep Time'],
                                        [`${selected.rating}/5`, 'Rating'],
                                    ].map(([value, label]) => (
                                        <div
                                            key={label}
                                            className="rounded-[9px] bg-cafe-surface px-[14px] py-[9px] text-center dark:bg-cafe-dark"
                                        >
                                            <strong className="block text-[0.92rem] text-cafe-primary dark:text-cafe-dark-text">
                                                {value}
                                            </strong>
                                            <span className="text-[0.68rem] text-[#bbb]">
                                                {label}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mb-[18px] flex items-center gap-[11px]">
                                    <button
                                        type="button"
                                        aria-label="Decrease quantity"
                                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                        className="h-[34px] w-[34px] rounded-full border-2 border-cafe-secondary font-bold text-cafe-secondary-dark hover:bg-cafe-secondary hover:text-white dark:text-cafe-secondary-light dark:hover:text-white"
                                    >
                                        −
                                    </button>
                                    <span className="min-w-[30px] text-center text-lg font-bold">
                                        {quantity}
                                    </span>
                                    <button
                                        type="button"
                                        aria-label="Increase quantity"
                                        onClick={() => setQuantity((q) => q + 1)}
                                        className="h-[34px] w-[34px] rounded-full border-2 border-cafe-secondary font-bold text-cafe-secondary-dark hover:bg-cafe-secondary hover:text-white dark:text-cafe-secondary-light dark:hover:text-white"
                                    >
                                        +
                                    </button>
                                    <span className="text-[0.82rem] text-[#aaa]">portion</span>
                                </div>
                                <div className="mb-5 flex flex-wrap gap-[5px]">
                                    {selected.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-cafe-earth/10 px-[11px] py-[3px] text-[0.73rem] font-semibold"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCartCount((count) => count + quantity);
                                        setSelected(null);
                                    }}
                                    className="flex w-full items-center justify-center gap-[9px] rounded-xl bg-gradient-to-br from-cafe-secondary to-cafe-secondary-dark p-[15px] font-bold text-white"
                                >
                                    <i className="fas fa-shopping-cart" />
                                    Add to Cart
                                </button>
                                <p className="mt-2 text-xs text-gray-500 dark:text-cafe-dark-muted">
                                    Cart count is stored only while this page is open.
                                </p>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </section>
    );
}
