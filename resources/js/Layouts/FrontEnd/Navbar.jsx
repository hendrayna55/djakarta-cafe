import { useEffect, useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { container } from './container';
import { Link, usePage } from '@inertiajs/react';

const links = [
    ['Home', 'hero'],
    ['About', 'about'],
    ['Menu', 'menu'],
    ['Chefs', 'chefs'],
    ['Reservation', 'reservation'],
    ['Reviews', 'testimonials'],
    ['Contact', 'contact-section'],
];

export default function Navbar() {
    const { component } = usePage();
    const isHome = component === 'FrontEnd/Home/Welcome';
    
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('hero');
    const { setSearchOpen, cartCount } = useHome();

    useEffect(() => {
        const update = () => {
            const current = links
                .map(([, id]) => document.getElementById(id))
                .filter(Boolean)
                .filter((section) => section.getBoundingClientRect().top <= 120)
                .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)
                .pop();
            if (current) setActive(current.id);
        };
        window.addEventListener('scroll', update, { passive: true });
        update();
        return () => window.removeEventListener('scroll', update);
    }, []);

    return (
        <nav
            className="sticky top-0 z-40 bg-white shadow-sm dark:bg-[#202328]"
            aria-label="Main navigation"
        >
            <div className={`${container} flex flex-wrap items-center justify-between py-2`}>
                <Link href={route('home')} className="flex items-center gap-3">
                    <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-gradient-to-br from-[#e8281a] to-[#f6a623] text-xl text-white shadow-[0_4px_15px_rgba(232,40,26,0.35)]">
                        <i className="fas fa-utensils" />
                    </span>
                    <span>
                        <strong className="block font-['Playfair_Display',serif] text-2xl font-black leading-none text-[#1a1a1a] dark:text-[#f5f2ee]">
                            Djakarta <span className="text-[#e8281a] dark:text-[#ff887b]">Cafe</span>
                        </strong>
                        <small className="text-[0.62rem] uppercase tracking-[2px] text-[#aaa]">
                            ジャカルタカフェ
                        </small>
                    </span>
                </Link>
                <button
                    type="button"
                    className="p-2 text-xl text-[#e8281a] dark:text-[#ff887b] lg:hidden"
                    aria-label="Toggle navigation"
                    aria-expanded={open}
                    aria-controls="navmenu"
                    onClick={() => setOpen(!open)}
                >
                    <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`} />
                </button>
                <div
                    id="navmenu"
                    className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-5 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:pt-0`}
                >
                    <ul className="flex flex-col gap-4 text-[0.87rem] font-medium text-[#333] dark:text-[#e8e4df] lg:mx-auto lg:flex-row lg:items-center lg:gap-0">
                        {links.map(([label, id]) => (
                            <li key={id}>
                                <Link
                                    href={route('home') + `#${id}`}
                                    onClick={() => setOpen(false)}
                                    className={`relative block hover:text-[#e8281a] dark:hover:text-[#ff887b] lg:px-[10px] lg:py-[26px] lg:after:absolute lg:after:bottom-0 lg:after:left-1/2 lg:after:h-[3px] lg:after:-translate-x-1/2 lg:after:rounded-t lg:after:bg-[#e8281a] lg:after:transition-all lg:after:content-[''] xl:px-[13px] ${isHome && active === id ? 'text-[#e8281a] dark:text-[#ff887b] lg:after:w-[55%]' : 'lg:after:w-0 hover:after:w-[55%]'}`}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="flex items-center gap-4">
                        {isHome ? (
                            <button
                                type="button"
                                aria-label="Search menu"
                                className="p-2"
                                onClick={() => {
                                    setOpen(false);
                                    setSearchOpen(true);
                                }}
                            >
                                <i className="fas fa-search" />
                            </button>
                        ) : (
                            <a href="#order-search" aria-label="Search menu" className="p-2" onClick={() => setOpen(false)}>
                                <i className="fas fa-search" />
                            </a>
                        )}
                        <Link href={route('order.index')} onClick={() => setOpen(false)} className="whitespace-nowrap rounded-lg bg-gradient-to-br from-[#e8281a] to-[#c01e12] px-5 py-2.5 text-[0.84rem] font-semibold text-white shadow-[0_4px_15px_rgba(232,40,26,0.3)]">
                            <i className="fas fa-shopping-bag mr-2" />
                            Order Now{cartCount > 0 && ` (${cartCount})`}
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
