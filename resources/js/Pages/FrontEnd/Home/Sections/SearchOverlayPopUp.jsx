import { useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { useMenuData } from '@/Data/FrontEnd/menuData';
import { useFeaturedCategories } from './Category';
import { Modal } from './Shared';

export default function SearchOverlayPopUp() {
    const { searchOpen, setSearchOpen, setCategory, setSearch } = useHome();
    const { menuItems } = useMenuData();
    const categories = useFeaturedCategories();
    const [query, setQuery] = useState('');
    const submit = (value, category = 'all') => {
        setSearch(value.trim());
        setCategory(category);
        setSearchOpen(false);
        document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
    };
    return (
        <Modal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            title="Search menu"
            variant="search"
        >
            <h2 className="mb-[26px] text-center font-['Playfair_Display',serif] text-2xl">
                What are you craving today?
            </h2>
            <form
                className="flex overflow-hidden rounded-full border-2 border-white/20 bg-white/5"
                onSubmit={(event) => {
                    event.preventDefault();
                    submit(query);
                }}
            >
                <input
                    aria-label="Search menu"
                    autoComplete="off"
                    className="min-w-0 flex-1 border-0 bg-transparent px-6 py-[17px] text-[1.05rem] text-white placeholder:text-white/40 focus:ring-0"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Cari kopi, teh, nasi goreng..."
                />
                <button
                    className="bg-cafe-secondary px-[26px] text-white hover:bg-cafe-secondary-dark"
                    type="submit"
                    aria-label="Search"
                >
                    <i className="fas fa-search" />
                </button>
            </form>
            <div className="mt-7 flex flex-wrap justify-center gap-[9px]">
                {categories.map(({ id, label }) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => {
                            setQuery('');
                            submit('', id);
                        }}
                        className="flex items-center gap-[7px] rounded-full border border-white/15 bg-white/[0.07] px-[18px] py-[7px] text-[0.83rem] text-white/80 hover:border-cafe-secondary hover:bg-cafe-secondary hover:text-white"
                    >
                        {label}
                    </button>
                ))}
            </div>
            <div className="mt-[26px] text-center">
                <p className="mb-[9px] text-[0.8rem] text-white/45">
                    <i className="fas fa-fire mr-1 text-cafe-tan" />
                    Coba cari
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                    {menuItems
                        .filter((item) => item.featured)
                        .map(({ id, title }) => (
                            <button
                                type="button"
                                key={id}
                                onClick={() => setQuery(title)}
                                className="rounded-full border border-cafe-tan/30 bg-cafe-tan/[0.13] px-[13px] py-[3px] text-[0.76rem] text-cafe-tan hover:bg-cafe-tan hover:text-cafe-primary"
                            >
                                {title}
                            </button>
                        ))}
                </div>
            </div>
        </Modal>
    );
}
