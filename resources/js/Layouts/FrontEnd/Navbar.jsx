import { useEffect, useState } from 'react';
import { useHome } from '@/Contexts/FrontEnd/HomeContext';
import { container } from './container';
import { Link, usePage } from '@inertiajs/react';

const links = [
    // ['Home', 'hero'],
    ['About', 'about'],
    ['Menu', 'menu'],
    ['Chefs', 'chefs'],
    ['Reservation', 'reservation'],
    ['Reviews', 'testimonials'],
    ['Contact', 'contact-section'],
];

export default function Navbar() {
    const { component, props } = usePage();
    const isHome = component === 'FrontEnd/Home/Welcome';
    const isOrderPage = component === 'FrontEnd/Order/Order';
    const isTrackPage = ['FrontEnd/Order/Track', 'FrontEnd/Order/Show'].includes(component);

    const auth = props.auth?.user ?? null;

    const sh_variabel = props.sh_variabel ?? [];
    const logo = sh_variabel.find((item) => item.code === 'logo_aplikasi')?.value ?? 'apps-logo.jpg';

    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('hero');
    const { cartCount } = useHome();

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
            className="sticky top-0 z-40 bg-white shadow-sm dark:bg-cafe-dark-surface"
            aria-label="Main navigation"
        >
            <div className={`${container} flex flex-wrap items-center justify-between py-2`}>
                <Link href={route('home')} className="flex items-center gap-3">
                    <span className="flex h-[46px] w-[46px] items-center justify-center overflow-hidden rounded-full bg-cafe-primary text-xl text-white shadow-[0_4px_15px_rgba(77,48,4,0.25)]">
                        {/* <i className="fas fa-utensils" /> */}
                        <img
                            src={`/website-resource/${logo}`}
                            alt="Logo"
                            className="h-full w-full object-cover"
                        />
                    </span>
                    <span>
                        <strong className="block font-['Playfair_Display',serif] text-2xl font-black leading-none text-cafe-primary dark:text-cafe-dark-text">
                            Djakarta{' '}
                            <span className="text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                Cafe
                            </span>
                        </strong>
                        <small className="text-[0.62rem] uppercase tracking-[2px] text-[#aaa]">
                            ジャカルタカフェ
                        </small>
                    </span>
                </Link>
                <button
                    type="button"
                    className="p-2 text-xl text-cafe-secondary-dark dark:text-cafe-secondary-light lg:hidden"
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
                    <ul className="flex flex-col gap-4 text-[0.87rem] font-medium text-[#333] dark:text-cafe-dark-text lg:mx-auto lg:flex-row lg:items-center lg:gap-0">
                        <Link
                            href={route('home')}
                            onClick={() => setOpen(false)}
                            className={`relative block hover:text-cafe-secondary-dark dark:hover:text-cafe-secondary-light lg:px-[10px] lg:py-[26px] lg:after:absolute lg:after:bottom-0 lg:after:left-1/2 lg:after:h-[3px] lg:after:-translate-x-1/2 lg:after:rounded-t lg:after:bg-cafe-secondary lg:after:transition-all lg:after:content-[''] xl:px-[13px]`}
                        >
                            Home
                        </Link>
                        {links.map(([label, id]) => (
                            <li key={id}>
                                <Link
                                    href={route('home') + `#${id}`}
                                    onClick={() => setOpen(false)}
                                    className={`relative block hover:text-cafe-secondary-dark dark:hover:text-cafe-secondary-light lg:px-[10px] lg:py-[26px] lg:after:absolute lg:after:bottom-0 lg:after:left-1/2 lg:after:h-[3px] lg:after:-translate-x-1/2 lg:after:rounded-t lg:after:bg-cafe-secondary lg:after:transition-all lg:after:content-[''] xl:px-[13px] ${isHome && active === id ? 'text-cafe-secondary-dark dark:text-cafe-secondary-light lg:after:w-[55%]' : 'lg:after:w-0 hover:after:w-[55%]'}`}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <div className="flex flex-wrap items-center gap-3">
                        {/* Dashboard dan Track Order sengaja tidak setegas Order Now */}
                        <Link
                            href={route('order.track')}
                            onClick={() => setOpen(false)}
                            aria-current={isTrackPage ? 'page' : undefined}
                            className={`whitespace-nowrap px-1 py-2 text-[0.84rem] font-semibold underline-offset-4 hover:underline ${isTrackPage ? 'text-cafe-secondary-dark underline dark:text-cafe-secondary-light' : 'text-cafe-primary dark:text-cafe-dark-text'}`}
                        >
                            <i className="fas fa-receipt mr-2" aria-hidden="true" />
                            Track Order
                        </Link>
                        {auth && (
                            <Link
                                href={route('portal.index')}
                                className="whitespace-nowrap rounded-lg border border-cafe-primary/30 px-4 py-2 text-[0.84rem] font-semibold text-cafe-primary transition hover:border-cafe-primary hover:bg-cafe-primary hover:text-white dark:border-cafe-dark-border dark:text-cafe-dark-text dark:hover:bg-cafe-dark-card"
                            >
                                <i className="fas fa-th-large mr-2" aria-hidden="true" />
                                Dashboard
                            </Link>
                        )}

                        {!isOrderPage && (
                            <Link
                                href={route('order.index')}
                                onClick={() => setOpen(false)}
                                className="whitespace-nowrap rounded-lg bg-gradient-to-br from-cafe-secondary to-cafe-secondary-dark px-5 py-2.5 text-[0.84rem] font-semibold text-white shadow-[0_4px_15px_rgba(223,34,40,0.3)]"
                            >
                                <i className="fas fa-shopping-bag mr-2" />
                                Order Now{cartCount > 0 && ` (${cartCount})`}
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
