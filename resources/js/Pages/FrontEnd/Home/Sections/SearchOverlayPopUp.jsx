import { useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { categories } from './Category';
import { image, Modal } from './Shared';

export default function SearchOverlayPopUp() {
    const { searchOpen, setSearchOpen, setCategory, setSearch } = useHome();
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
                    placeholder="Search burgers, pizza, chicken..."
                />
                <button
                    className="bg-[#e8281a] px-[26px] text-white hover:bg-[#c01e12]"
                    type="submit"
                    aria-label="Search"
                >
                    <i className="fas fa-search" />
                </button>
            </form>
            <div className="mt-7 flex flex-wrap justify-center gap-[9px]">
                {[...categories, ['pasta', 'Pasta']].map(([id, label], index) => (
                    <button
                        key={id}
                        type="button"
                        onClick={() => {
                            setQuery('');
                            submit('', id);
                        }}
                        className="flex items-center gap-[7px] rounded-full border border-white/15 bg-white/[0.07] px-[18px] py-[7px] text-[0.83rem] text-white/80 hover:border-[#e8281a] hover:bg-[#e8281a] hover:text-white"
                    >
                        <img
                            src={image(`menu/${[1, 1, 2, 3, 4, 5, 6][index]}.jpg`)}
                            alt=""
                            className="h-[26px] w-[26px] rounded-full object-cover"
                        />
                        {label}
                    </button>
                ))}
            </div>
            <div className="mt-[26px] text-center">
                <p className="mb-[9px] text-[0.8rem] text-white/45">
                    <i className="fas fa-fire mr-1 text-[#f6a623]" />
                    Trending Searches
                </p>
                <div className="flex flex-wrap justify-center gap-1.5">
                    {[
                        'Smash Burger',
                        'Nashville Chicken',
                        'Truffle Pizza',
                        'Lava Cake',
                        'Loaded Fries',
                        'Mango Shake',
                    ].map((tag) => (
                        <button
                            type="button"
                            key={tag}
                            onClick={() => setQuery(tag)}
                            className="rounded-full border border-[#f6a623]/30 bg-[#f6a623]/[0.13] px-[13px] py-[3px] text-[0.76rem] text-[#f6a623] hover:bg-[#f6a623] hover:text-[#1a1a1a]"
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>
        </Modal>
    );
}
