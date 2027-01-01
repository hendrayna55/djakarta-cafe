import '../../../css/frontend/all.min.css';

import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { heading, muted } from '@/Components/Portal/styles';

// "maxRole": role paling rendah yang boleh melihat (1 superadmin, 2 admin, 3 staff)
const menus = [
    { label: 'Dashboard', icon: 'fa-th-large', route: 'portal.index' },
    { label: 'Profile', icon: 'fa-user-circle', route: 'portal.profile.edit' },
    { label: 'Pesanan', icon: 'fa-receipt', route: 'portal.orders.index', maxRole: 3 },
    { section: 'Menu kafe', maxRole: 3 },
    { label: 'Kategori FnB', icon: 'fa-tags', route: 'portal.product-categories.index', maxRole: 3 },
    { label: 'Data FnB', icon: 'fa-utensils', route: 'portal.products.index', maxRole: 3 },
    { section: 'Konten', maxRole: 3 },
    { label: 'Galeri', icon: 'fa-images', route: 'portal.gallery.index', maxRole: 3 },
    { label: 'Tim', icon: 'fa-users', route: 'portal.team.index', maxRole: 3 },
    { label: 'Testimoni', icon: 'fa-comment-dots', route: 'portal.testimonials.index', maxRole: 3 },
    { label: 'Sejarah', icon: 'fa-history', route: 'portal.histories.index', maxRole: 3 },
    { label: 'Kategori Blog', icon: 'fa-folder-open', route: 'portal.post-categories.index', maxRole: 3 },
    { label: 'Blog', icon: 'fa-newspaper', route: 'portal.posts.index', maxRole: 3 },
    // "manages": hanya tampil jika akun boleh mengelola role tersebut
    { section: 'Pengguna', manages: [2, 3, 4] },
    { label: 'Data Admin', icon: 'fa-user-shield', route: 'portal.users.admins.index', manages: [2] },
    { label: 'Data Staff', icon: 'fa-user-tie', route: 'portal.users.staff.index', manages: [3] },
    { label: 'Data Member', icon: 'fa-user-friends', route: 'portal.users.members.index', manages: [4] },
    { section: 'Sistem' },
    { label: 'Riwayat Data', icon: 'fa-clipboard-list', route: 'portal.data-histories.index', maxRole: 2 },
    { label: 'Variabel', icon: 'fa-sliders-h', route: 'portal.variables.index', maxRole: 1 },
    {
        label: 'Setting',
        icon: 'fa-cog',
        children: [
            { label: 'Aplikasi', route: 'portal.settings.application', maxRole: 2 },
            { label: 'Akun', route: 'portal.settings.account' },
        ],
    },
];

const itemClass = (active) =>
    `flex w-full items-center gap-3 rounded-2xl px-4 py-2.5 text-sm font-medium transition ${
        active
            ? 'bg-cafe-secondary text-white shadow-[0_8px_20px_rgba(223,34,40,0.3)]'
            : 'text-white/75 hover:bg-white/10 hover:text-white'
    }`;

function SettingMenu({ menu, onNavigate }) {
    const isActive = menu.children.some((child) => route().current(child.route));
    const [open, setOpen] = useState(isActive);

    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                className={itemClass(false)}
            >
                <i className={`fas ${menu.icon} w-5 text-center`} aria-hidden="true" />
                <span className="flex-1 text-left">{menu.label}</span>
                <i
                    className={`fas fa-chevron-down text-xs transition ${open ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                />
            </button>
            {open && (
                <div className="ml-6 mt-1 space-y-1 border-l border-white/15 pl-3">
                    {menu.children.map((child) => (
                        <Link
                            key={child.route}
                            href={route(child.route)}
                            onClick={onNavigate}
                            className={itemClass(route().current(child.route))}
                        >
                            {child.label}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function PortalLayout({ title, description, actions, children }) {
    const { auth, sh_variabel = [] } = usePage().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const value = (code) => sh_variabel.find((item) => item.code === code)?.value;
    const appName = value('nama_aplikasi') || 'Djakarta Cafe';
    const logo = value('logo_aplikasi') || 'apps-logo.jpg';
    const closeSidebar = () => setSidebarOpen(false);
    const canSee = (menu) =>
        (!menu.maxRole || Number(auth.user.role) <= menu.maxRole) &&
        (!menu.manages || menu.manages.some((role) => auth.manageableRoles.includes(role)));
    const visibleMenus = menus
        .filter(canSee)
        .map((menu) =>
            menu.children ? { ...menu, children: menu.children.filter(canSee) } : menu,
        );

    return (
        <div className="min-h-screen bg-cafe-surface font-['Poppins',sans-serif] text-cafe-primary dark:bg-cafe-dark dark:text-cafe-dark-text">
            <Head title={title}>
                <link rel="icon" href={`/website-resource/${logo}`} />
                <link
                    href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Playfair+Display:wght@600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>

            {sidebarOpen && (
                <button
                    type="button"
                    aria-label="Tutup menu"
                    onClick={closeSidebar}
                    className="fixed inset-0 z-30 bg-black/50 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-gradient-to-b from-cafe-primary to-cafe-primary-dark p-4 text-white transition-all duration-300 lg:visible lg:translate-x-0 ${sidebarOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'}`}
            >
                <Link href={route('portal.index')} className="flex items-center gap-3 px-2 py-3">
                    <img
                        src={`/website-resource/${logo}`}
                        alt=""
                        className="h-11 w-11 rounded-full border-2 border-cafe-tan object-cover"
                    />
                    <span>
                        <span className={`${heading} block text-lg leading-tight`}>{appName}</span>
                        <span className="font-['Dancing_Script',cursive] text-cafe-tan">
                            Portal pengelola
                        </span>
                    </span>
                </Link>

                <nav aria-label="Menu portal" className="mt-3 flex-1 space-y-1 overflow-y-auto pr-1">
                    {visibleMenus.map((menu) => {
                        if (menu.section) {
                            return (
                                <p
                                    key={menu.section}
                                    className="px-4 pb-1 pt-4 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cafe-tan/80"
                                >
                                    {menu.section}
                                </p>
                            );
                        }

                        if (menu.children) {
                            return (
                                <SettingMenu key={menu.label} menu={menu} onNavigate={closeSidebar} />
                            );
                        }

                        return (
                            <Link
                                key={menu.route}
                                href={route(menu.route)}
                                onClick={closeSidebar}
                                aria-current={route().current(menu.route) ? 'page' : undefined}
                                className={itemClass(route().current(menu.route))}
                            >
                                <i className={`fas ${menu.icon} w-5 text-center`} aria-hidden="true" />
                                {menu.label}
                            </Link>
                        );
                    })}
                </nav>

                <button
                    type="button"
                    onClick={() => router.post(route('logout'))}
                    className={`${itemClass(false)} mt-3 border border-white/15`}
                >
                    <i className="fas fa-sign-out-alt w-5 text-center" aria-hidden="true" />
                    Logout
                </button>
            </aside>

            <div className="lg:pl-72">
                <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-cafe-border/70 bg-cafe-surface/90 px-4 py-3 backdrop-blur dark:border-cafe-dark-border/60 dark:bg-cafe-dark/90 sm:px-8">
                    <button
                        type="button"
                        aria-label="Buka menu"
                        onClick={() => setSidebarOpen(true)}
                        className="h-10 w-10 rounded-full bg-white shadow dark:bg-cafe-dark-card lg:hidden"
                    >
                        <i className="fas fa-bars" aria-hidden="true" />
                    </button>
                    <a
                        href={route('home')}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-semibold hover:text-cafe-secondary"
                    >
                        <i className="fas fa-external-link-alt mr-2" aria-hidden="true" />
                        Lihat website
                    </a>
                    <Link href={route('portal.profile.edit')} className="ml-auto flex items-center gap-3">
                        <span className="hidden text-right sm:block">
                            <span className="block text-sm font-semibold">{auth.user.name}</span>
                            <span className={`block text-xs ${muted}`}>{auth.user.email}</span>
                        </span>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-cafe-secondary font-semibold uppercase text-white">
                            {auth.user.name.charAt(0)}
                        </span>
                    </Link>
                </header>

                <main className="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-8">
                    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <h1 className={`${heading} text-3xl`}>{title}</h1>
                            {description && <p className={`mt-1 text-sm ${muted}`}>{description}</p>}
                        </div>
                        {actions}
                    </div>
                    {children}
                </main>
            </div>
        </div>
    );
}
