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

    const { props } = usePage();
    const sh_variabel = props.sh_variabel ?? [];
    
    const whatsapp_official = sh_variabel.find((item) => item.code === 'whatsapp_official')?.value ?? '';
    const email_official = sh_variabel.find((item) => item.code === 'email_official')?.value ?? '';
    const alamat = sh_variabel.find((item) => item.code === 'alamat')?.value ?? '';
    const jam_operasional = sh_variabel.find((item) => item.code === 'jam_operasional')?.value ?? '';
    const teks_footer = sh_variabel.find((item) => item.code === 'teks_footer')?.value ?? '';

    const developer = sh_variabel.find((item) => item.code === 'developer')?.value ?? '';
    const link_developer = sh_variabel.find((item) => item.code === 'link_developer')?.value ?? '';

    const link_facebook = sh_variabel.find((item) => item.code === 'link_facebook')?.value ?? '';
    const link_instagram = sh_variabel.find((item) => item.code === 'link_instagram')?.value ?? '';
    const link_tiktok = sh_variabel.find((item) => item.code === 'link_tiktok')?.value ?? '';
    const link_youtube = sh_variabel.find((item) => item.code === 'link_youtube')?.value ?? '';
    const link_x = sh_variabel.find((item) => item.code === 'link_x')?.value ?? '';

    const socialLinks = {
        'facebook-f': `https://facebook.com/${link_facebook}`,
        'instagram': `https://instagram.com/${link_instagram}`,
        'tiktok': `https://tiktok.com/${link_tiktok}`,
        'youtube': `https://youtube.com/${link_youtube}`,
        'twitter': `https://twitter.com/${link_x}`,
    };

    return (
        <footer className="bg-cafe-primary pt-[68px] text-cafe-dark-text">
            <div className={`${container} grid gap-12 sm:grid-cols-2 lg:grid-cols-12`}>
                <div className="lg:col-span-4">
                    <h2 className="font-['Playfair_Display',serif] text-[1.9rem] font-black text-white">
                        Djakarta <span className="text-cafe-secondary-light">Cafe</span>
                    </h2>
                    <p className="mt-2 text-[0.86rem] leading-[1.8]">
                        {teks_footer}
                    </p>
                    <div className="mt-[18px] flex gap-[9px]">
                        {Object.keys(socialLinks).map((name) => (
                            <a
                                key={name}
                                href={socialLinks[name] || '#'}
                                aria-label={name}
                                className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-white/[0.06] text-sm hover:bg-cafe-secondary hover:text-white"
                                target="_blank" rel="noopener noreferrer"
                            >
                                <i className={`fab fa-${name}`} />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <h3 className="mb-[18px] inline-block border-b-2 border-cafe-secondary pb-[9px] text-[0.95rem] font-bold text-white">
                        Quick Links
                    </h3>
                    <ul className="space-y-2 text-[0.86rem]">
                        {quickLinks.map(([label, id]) => (
                            <li key={id}>
                                <a className="hover:text-cafe-tan" href={`${homePath}#${id}`}>
                                    <i className="fas fa-chevron-right mr-2 text-[0.68rem] text-cafe-secondary-light" />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:col-span-2">
                    <h3 className="mb-[18px] inline-block border-b-2 border-cafe-secondary pb-[9px] text-[0.95rem] font-bold text-white">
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
                                <a href={`${homePath}#menu`} className="hover:text-cafe-tan">
                                    <i className="fas fa-chevron-right mr-2 text-[0.68rem] text-cafe-secondary-light" />
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="lg:col-span-4">
                    <h3 className="mb-[18px] inline-block border-b-2 border-cafe-secondary pb-[9px] text-[0.95rem] font-bold text-white">
                        Get In Touch
                    </h3>
                    <ul className="space-y-[14px] text-[0.83rem]">
                        {[
                            [
                                'fa-map-marker-alt',
                                'Address',
                                { value: alamat },
                            ],
                            ['fa-phone-alt', 'Phone', { value: whatsapp_official }],
                            ['fa-envelope', 'Email', { value: email_official }],
                            ['fa-clock', 'Hours', { value: jam_operasional }],
                        ].map(([icon, label, { value }]) => (
                            <li key={label} className="flex gap-[11px]">
                                <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[7px] bg-white/10 text-cafe-secondary-light">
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
            <div className="mt-[46px] border-t border-white/[0.06] px-5 py-[18px] text-center text-[0.8rem] text-cafe-dark-text">
                © 2026 Djakarta Cafe. All Rights Reserved by{' '}
                <a
                    href={link_developer}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cafe-tan"
                >
                    {developer}
                </a>
                .
                <span className="ml-4">
                    <a href="#">Privacy Policy</a> · <a href="#">Terms</a> · <a href="#">Cookies</a>
                </span>
            </div>
        </footer>
    );
}
