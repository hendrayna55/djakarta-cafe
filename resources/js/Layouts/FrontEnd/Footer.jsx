import { container } from './container';
import { usePage } from '@inertiajs/react';

const quickLinks = [
    ['Home', 'hero'],
    ['About Us', 'about'],
    ['Our Menu', 'menu'],
    ['Reservation', 'reservation'],
    ['Blog', 'blog'],
    ['Contact', 'contact-section'],
];

export default function Footer() {
    const { component } = usePage();
    const homePath = component === 'FrontEnd/Home/Welcome' ? '' : route('home');

    return (
        <footer className="bg-[#1a1a1a] pt-[68px] text-white dark:text-[#bfc4c9]">
            <div className={`${container} grid gap-12 sm:grid-cols-2 lg:grid-cols-12`}>
                <div className="lg:col-span-4">
                    <h2 className="font-['Playfair_Display',serif] text-[1.9rem] font-black text-white">
                        Djakarta <span className="text-[#e8281a]">Cafe</span>
                    </h2>
                    <p className="mt-2 text-[0.86rem] leading-[1.8]">
                        We bring the world's finest flavors together in a fast, friendly, and
                        affordable experience. Every meal crafted with love.
                    </p>
                    <div className="mt-[18px] flex gap-[9px]">
                        {['facebook-f', 'instagram', 'twitter', 'youtube', 'tiktok'].map((name) => (
                            <a
                                key={name}
                                href="#"
                                aria-label={name}
                                className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-white/[0.06] text-sm hover:bg-[#e8281a] hover:text-white"
                            >
                                <i className={`fab fa-${name}`} />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <h3 className="mb-[18px] inline-block border-b-2 border-[#e8281a] pb-[9px] text-[0.95rem] font-bold text-white">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-[0.86rem]">
                        {quickLinks.map(([label, id]) => (
                            <li key={id}>
                                <a className="hover:text-[#f6a623]" href={`${homePath}#${id}`}>
                                    <i className="fas fa-chevron-right mr-2 text-[0.68rem] text-[#e8281a]" />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:col-span-2">
                    <h3 className="mb-[18px] inline-block border-b-2 border-[#e8281a] pb-[9px] text-[0.95rem] font-bold text-white">
                        Our Menu
                    </h3>
                    <ul className="space-y-2 text-[0.86rem]">
                        {[
                            'Burgers',
                            'Pizza',
                            'Fried Chicken',
                            'Wraps & Rolls',
                            'Pasta',
                            'Desserts',
                        ].map((item) => (
                            <li key={item}>
                                <a href={`${homePath}#menu`} className="hover:text-[#f6a623]">
                                    <i className="fas fa-chevron-right mr-2 text-[0.68rem] text-[#e8281a]" />
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:col-span-4">
                    <h3 className="mb-[18px] inline-block border-b-2 border-[#e8281a] pb-[9px] text-[0.95rem] font-bold text-white">
                        Get In Touch
                    </h3>
                    <ul className="space-y-[14px] text-[0.83rem]">
                        {[
                            [
                                'fa-map-marker-alt',
                                'Address',
                                'グランドハイツ玉津 1st floor, 2 Chome-7-2 Tamatsu, Higashinari Ward, Osaka, 537-0023',
                            ],
                            ['fa-phone-alt', 'Phone', '+81 060-0123-4567'],
                            ['fa-envelope', 'Email', 'djakartacafe@kenjipedia.com'],
                            ['fa-clock', 'Hours', 'Wed - Sun: 5 PM - 11 PM'],
                        ].map(([icon, label, value]) => (
                            <li key={label} className="flex gap-[11px]">
                                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[7px] bg-[#e8281a]/[0.14] text-[#e8281a]">
                                    <i className={`fas ${icon}`} />
                                </span>
                                <span>
                                    <strong className="block text-[0.77rem] text-[#bbb]">
                                        {label}
                                    </strong>
                                    {value}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="mt-[46px] border-t border-white/[0.06] px-5 py-[18px] text-center text-[0.8rem] text-white dark:text-[#bfc4c9]">
                © 2026 Djakarta Cafe. All Rights Reserved by{' '}
                <a
                    href="https://bestwpware.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#f6a623]"
                >
                    Kenjipedia
                </a>
                .
                <span className="ml-4">
                    <a href="#">Privacy Policy</a> · <a href="#">Terms</a> · <a href="#">Cookies</a>
                </span>
            </div>
        </footer>
    );
}
