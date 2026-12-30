import { useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { container, Heading, Modal, redButton, section } from './Shared';
import { menuItems } from '@/Data/FrontEnd/menuData';
const filters = [
    ['all', 'All'],
    ['burgers', 'Burgers'],
    ['pizza', 'Pizza'],
    ['chicken', 'Chicken'],
    ['wraps', 'Wraps'],
    ['desserts', 'Desserts'],
    ['pasta', 'Pasta'],
];
const badges = {
    burgers: ['Hot', 'bg-[#f6a623] text-[#1a1a1a]'],
    pizza: ['New', 'bg-[#2d6a4f] text-white'],
    chicken: ['Best Seller', 'bg-[#e8281a] text-white'],
    desserts: ['New', 'bg-[#2d6a4f] text-white'],
    pasta: ["Chef's Pick", 'bg-[#f6a623] text-[#1a1a1a]'],
};
const summaries = {
    burgers: 'Double smashed patty, cheddar, caramelized onions, pickles & special sauce',
    pizza: 'San Marzano tomatoes, buffalo mozzarella, basil & truffle oil on sourdough',
    chicken: 'Crispy fried chicken in fiery Nashville spice blend with honey drizzle',
    wraps: 'Grilled chicken, peppers, sour cream & guacamole in a warm tortilla',
    desserts: 'Molten chocolate cake with Nutella center, vanilla ice cream & caramel',
    pasta: 'Al dente tagliatelle, wild mushrooms, black truffle, parmesan & thyme',
};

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
        <section id="menu" className={`${section} bg-[#f9f5f0] dark:bg-[#202328]`}>
            <div className={container}>
                <Heading eyebrow="What's Cooking">
                    Our Delicious <span className="text-[#e8281a] dark:text-[#ff887b]">Menu</span>
                </Heading>
                <div className="mb-6 flex flex-wrap justify-center gap-1.5">
                    {filters.map(([id, label]) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => {
                                setCategory(id);
                                setSearch('');
                            }}
                            aria-pressed={category === id && !search}
                            className={`rounded-full border-2 px-5 py-2 text-[0.84rem] font-semibold ${category === id && !search ? 'border-[#e8281a] bg-[#e8281a] text-white shadow-[0_5px_18px_rgba(232,40,26,0.24)]' : 'border-[#e5e5e5] bg-white text-[#666] hover:border-[#e8281a] hover:bg-[#e8281a] hover:text-white dark:border-[#535960] dark:bg-[#292d31] dark:text-[#e8e4df] dark:hover:border-[#e8281a] dark:hover:bg-[#e8281a] dark:hover:text-white'}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                {search && (
                    <p className="mb-5 text-center text-sm">
                        Results for “{search}”{' '}
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            className="ml-2 text-[#e8281a] underline dark:text-[#ff887b]"
                        >
                            Clear
                        </button>
                    </p>
                )}
                {visible.length === 0 && (
                    <p className="py-10 text-center text-gray-500 dark:text-[#c0c5ca]">
                        No menu items found.
                    </p>
                )}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {visible.map((item) => (
                        <article
                            key={item.title}
                            className="group overflow-hidden rounded-[18px] bg-white shadow-[0_4px_22px_rgba(0,0,0,0.07)] transition hover:-translate-y-2 hover:shadow-xl dark:bg-[#292d31]"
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
                                {badges[item.category] && (
                                    <span
                                        className={`absolute left-[13px] top-[13px] rounded-[7px] px-[11px] py-[3px] text-[0.7rem] font-bold ${badges[item.category][1]}`}
                                    >
                                        <i className="fas fa-star mr-1" />
                                        {badges[item.category][0]}
                                    </span>
                                )}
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
                                    className={`absolute right-[13px] top-[13px] h-[33px] w-[33px] rounded-full bg-white shadow ${favorites.includes(item.title) ? 'text-[#e8281a]' : 'text-[#ccc]'}`}
                                >
                                    <i
                                        className={`${favorites.includes(item.title) ? 'fas' : 'far'} fa-heart`}
                                    />
                                </button>
                            </div>
                            <div className="p-[18px]">
                                <p className="mb-[5px] text-[0.7rem] font-semibold uppercase tracking-wider text-[#f6a623]">
                                    {item.label}
                                </p>
                                <h3 className="mb-[5px] font-['Playfair_Display',serif] text-[1.05rem] font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                    {item.title}
                                </h3>
                                <p className="mb-[13px] text-[0.78rem] leading-normal text-[#aaa] dark:text-[#c0c5ca]">
                                    {summaries[item.category]}
                                </p>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <strong className="font-['Playfair_Display',serif] text-xl font-extrabold text-[#e8281a] dark:text-[#ff887b]">
                                            {item.price}
                                        </strong>{' '}
                                        {item.old && (
                                            <del className="text-xs text-[#ccc]">{item.old}</del>
                                        )}
                                        <p className="text-[0.73rem] text-[#f6a623]">
                                            ★★★★★{' '}
                                            <span className="text-[#bbb]">({item.reviews})</span>
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => open(item)}
                                        aria-label={`View ${item.title}`}
                                        className="h-9 w-9 rounded-full bg-gradient-to-br from-[#e8281a] to-[#c01e12] text-white shadow-[0_4px_11px_rgba(232,40,26,0.28)]"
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
                        View Full Menu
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
                                <p className="mb-[7px] text-[0.7rem] font-bold uppercase tracking-wider text-[#f6a623]">
                                    {selected.label}
                                </p>
                                <h2 className="mb-[9px] pr-8 font-['Playfair_Display',serif] text-[1.7rem] font-black text-[#1a1a1a] dark:text-[#f5f2ee]">
                                    {selected.title}
                                </h2>
                                <p className="mb-[14px] text-[0.88rem] text-[#f6a623]">
                                    ★★★★★{' '}
                                    <span className="text-[0.78rem] text-[#bbb]">
                                        {selected.rating} ({selected.reviews} reviews)
                                    </span>
                                </p>
                                <p className="mb-[18px] text-[0.88rem] leading-[1.8] text-[#777] dark:text-[#c0c5ca]">
                                    {selected.description}
                                </p>
                                <p className="mb-[14px] font-['Playfair_Display',serif] text-[1.9rem] font-black text-[#e8281a] dark:text-[#ff887b]">
                                    {selected.price}{' '}
                                    {selected.old && (
                                        <del className="text-[0.95rem] font-normal text-[#ccc]">
                                            {selected.old}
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
                                            className="rounded-[9px] bg-[#f9f5f0] px-[14px] py-[9px] text-center dark:bg-[#17191c]"
                                        >
                                            <strong className="block text-[0.92rem] text-[#1a1a1a] dark:text-[#f5f2ee]">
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
                                        className="h-[34px] w-[34px] rounded-full border-2 border-[#e8281a] font-bold text-[#e8281a] hover:bg-[#e8281a] hover:text-white dark:text-[#ff887b] dark:hover:text-white"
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
                                        className="h-[34px] w-[34px] rounded-full border-2 border-[#e8281a] font-bold text-[#e8281a] hover:bg-[#e8281a] hover:text-white dark:text-[#ff887b] dark:hover:text-white"
                                    >
                                        +
                                    </button>
                                    <span className="text-[0.82rem] text-[#aaa]">portion</span>
                                </div>
                                <div className="mb-5 flex flex-wrap gap-[5px]">
                                    {selected.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="rounded-full bg-[#f6a623]/10 px-[11px] py-[3px] text-[0.73rem] font-semibold"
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
                                    className="flex w-full items-center justify-center gap-[9px] rounded-xl bg-gradient-to-br from-[#e8281a] to-[#c01e12] p-[15px] font-bold text-white"
                                >
                                    <i className="fas fa-shopping-cart" />
                                    Add to Cart
                                </button>
                                <p className="mt-2 text-xs text-gray-500 dark:text-[#c0c5ca]">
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
