import { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ArrowUpRight, ChevronDown, CircleUserRound, LayoutDashboard, LogOut, Package, ShoppingCart, UsersRound, Wallet } from "lucide-react";
import { useAuth } from "@/Contexts/BackEnd/AuthContext";
import { useSidebar } from "@/Contexts/BackEnd/SidebarContext";
import getImagePath from "@/Utils/getImagePath";

const menuGroups = [
    {
        label: "Menu utama",
        items: [
            { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard, access: ["Superadmin", "Admin", "Member"] },
            { name: "User Profile", path: "/profile", icon: CircleUserRound, access: ["Superadmin", "Admin", "Member"] },
        ],
    },
    {
        label: "Kelola",
        items: [
            {
                name: "User",
                icon: UsersRound,
                access: ["Superadmin", "Admin", "Staff"],
                subItems: [
                    { name: "Admin", path: "/user/admin" },
                    { name: "Staff", path: "/user/staff" },
                    { name: "Member", path: "/user/member" },
                ],
            },
            { name: "Order", path: "/order", icon: ShoppingCart, access: ["Superadmin", "Admin", "Staff", "Member"] },
            { name: "Wallet", path: "/wallet", icon: Wallet, access: ["Superadmin", "Admin", "Staff", "Member"] },
            { name: "Product", path: "/product", icon: Package, access: ["Superadmin", "Admin", "Staff", "Member"] },
        ],
    },
];

export default function AppSidebar() {
    const { logout } = useAuth();
    const { isExpanded, isMobileOpen, isHovered, setIsHovered, toggleMobileSidebar } = useSidebar();
    const { url, props } = usePage();
    const user = props.auth.user;
    const pathname = url.split("?")[0];
    const [openSubmenu, setOpenSubmenu] = useState(null);
    const showLabels = isExpanded || isHovered || isMobileOpen;
    const isActive = (path) => pathname === path || pathname.startsWith(`${path}/`);
    const appName = props.sh_variabel?.find((item) => item.code === "nama_aplikasi")?.value || "Kenjipedia";
    const logo = props.sh_variabel?.find((item) => item.code === "logo_aplikasi")?.value;

    useEffect(() => {
        const activeMenu = menuGroups.flatMap((group) => group.items)
            .find((item) => item.subItems?.some((subItem) => pathname === subItem.path || pathname.startsWith(`${subItem.path}/`)));
        setOpenSubmenu(activeMenu?.name ?? null);
    }, [pathname]);

    useEffect(() => {
        if (!isMobileOpen) return;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") toggleMobileSidebar();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isMobileOpen, toggleMobileSidebar]);

    const closeMobile = () => {
        if (isMobileOpen) toggleMobileSidebar();
    };

    const itemClass = (active) => `group relative flex min-h-12 w-full items-center gap-3 overflow-hidden rounded-2xl px-2.5 text-left text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-700 motion-reduce:transition-none ${
        active
            ? "bg-gradient-to-br from-cafe-secondary to-cafe-secondary-dark text-white shadow-[0_8px_18px_-8px_rgba(127,29,29,0.65),inset_0_1px_0_rgba(255,255,255,0.28)]"
            : "text-slate-600 hover:bg-white/90 hover:text-slate-950 hover:shadow-[0_5px_18px_-10px_rgba(15,23,42,0.25)] dark:text-slate-300 dark:hover:bg-white/[0.08] dark:hover:text-white"
    } ${showLabels ? "" : "lg:justify-center"}`;

    const iconClass = (active) => `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
        active ? "bg-white/15 text-white ring-1 ring-inset ring-white/15" : "bg-slate-900/[0.04] text-slate-500 group-hover:bg-slate-900/[0.07] group-hover:text-slate-900 dark:bg-white/[0.06] dark:text-slate-400 dark:group-hover:bg-white/10 dark:group-hover:text-white"
    }`;

    return (
        <aside
            id="backend-sidebar"
            className={`backend-card fixed bottom-3 left-3 top-[88px] z-50 flex flex-col overflow-hidden shadow-[0_20px_60px_-20px_rgba(15,23,42,0.30),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl transition-[width,transform,visibility] duration-300 ease-out motion-reduce:transition-none dark:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] lg:bottom-4 lg:left-4 lg:top-4 lg:z-[70] ${
                showLabels ? "w-[290px] max-w-[85vw]" : "w-[90px]"
            } ${isMobileOpen ? "translate-x-0" : "invisible -translate-x-full"} lg:visible lg:translate-x-0`}
            onMouseEnter={() => !isExpanded && setIsHovered(true)}
            onMouseLeave={(event) => {
                if (!event.currentTarget.querySelector(":focus-visible")) setIsHovered(false);
            }}
            onFocusCapture={() => !isExpanded && setIsHovered(true)}
            onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) setIsHovered(false);
            }}
        >
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-br from-white via-white/20 to-slate-200/30 dark:from-white/[0.08] dark:via-transparent dark:to-transparent" />
            <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-slate-300/20 blur-3xl dark:bg-slate-400/10" />

            <Link href="/" onClick={closeMobile} className={`group relative hidden h-20 shrink-0 items-center gap-3 px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-700 lg:flex ${showLabels ? "" : "justify-center"}`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white bg-white p-1.5 shadow-[0_5px_16px_rgba(15,23,42,0.12)] dark:border-white/20">
                    <img src={logo ? getImagePath(`/backend/images/logo/${logo}`) : getImagePath("/backend/images/logo/logo-kenjipedia-rounded.png")} alt="" className="h-full w-full object-contain" />
                </span>
                {showLabels && (
                    <>
                        <span className="min-w-0 flex-1">
                            <span className="block truncate text-base font-bold tracking-tight text-slate-950 dark:text-white">{appName}</span>
                        </span>
                        <ArrowUpRight size={16} className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-700 dark:group-hover:text-white" aria-hidden="true" />
                    </>
                )}
            </Link>

            <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-3 pb-4 pt-5 no-scrollbar lg:pt-1">
                <nav aria-label="Navigasi utama" className="space-y-4">
                    {menuGroups.map((group) => {
                        const items = group.items.filter((item) => item.access.includes(user?.role?.name));
                        if (!items.length) return null;
                        return (
                            <div key={group.label}>
                                <div className={`mb-2 flex h-5 items-center px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-400 ${showLabels ? "" : "lg:justify-center"}`}>
                                    {showLabels ? group.label : "•••"}
                                </div>
                                <ul className="space-y-1">
                                    {items.map((item) => {
                                        const Icon = item.icon;
                                        const active = item.path ? isActive(item.path) : item.subItems.some((subItem) => isActive(subItem.path));
                                        const open = openSubmenu === item.name;
                                        return (
                                            <li key={item.name}>
                                                {item.subItems ? (
                                                    <>
                                                        <button type="button" className={itemClass(active)} aria-label={item.name} aria-expanded={open && showLabels} aria-controls={showLabels ? "sidebar-user-menu" : undefined} title={!showLabels ? item.name : undefined} onClick={() => {
                                                            if (!showLabels) setIsHovered(true);
                                                            setOpenSubmenu(open ? null : item.name);
                                                        }}>
                                                            <span className={iconClass(active)}><Icon size={18} strokeWidth={1.8} aria-hidden="true" /></span>
                                                            {showLabels && <><span className="flex-1">{item.name}</span><ChevronDown size={16} className={`mr-1 ${active ? "text-white/75" : "text-slate-400"} transition-transform duration-200 motion-reduce:transition-none ${open ? "rotate-180" : ""}`} aria-hidden="true" /></>}
                                                        </button>
                                                        {showLabels && (
                                                            <div id="sidebar-user-menu" aria-hidden={!open} className={`grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                                                                <div className="overflow-hidden">
                                                                    <ul className="ml-[28px] my-1 space-y-0.5 border-l border-slate-200 pl-5 dark:border-white/10">
                                                                        {item.subItems.map((subItem) => (
                                                                            <li key={subItem.path}>
                                                                                <Link href={subItem.path} onClick={closeMobile} tabIndex={open ? undefined : -1} aria-current={isActive(subItem.path) ? "page" : undefined} className={`block rounded-lg px-3 py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-700 ${isActive(subItem.path) ? "bg-slate-900/[0.06] font-semibold text-slate-950 dark:bg-white/[0.1] dark:text-white" : "text-slate-500 hover:bg-white hover:text-slate-950 dark:text-slate-400 dark:hover:bg-white/[0.06] dark:hover:text-white"}`}>
                                                                                    {subItem.name}
                                                                                </Link>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </>
                                                ) : (
                                                    <Link href={item.path} onClick={closeMobile} aria-label={item.name} aria-current={active ? "page" : undefined} title={!showLabels ? item.name : undefined} className={itemClass(active)}>
                                                        <span className={iconClass(active)}><Icon size={18} strokeWidth={1.8} aria-hidden="true" /></span>
                                                        {showLabels && <span className="flex-1">{item.name}</span>}
                                                        {showLabels && active && <span className="mr-1 h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />}
                                                    </Link>
                                                )}
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        );
                    })}
                </nav>

                <div className="mt-auto pt-4">
                    {["Superadmin", "Admin", "Staff", "Member"].includes(user?.role?.name) && (
                        <button type="button" onClick={logout} aria-label="Logout" title={!showLabels ? "Logout" : undefined} className={itemClass(false)}>
                            <span className={iconClass(false)}><LogOut size={18} strokeWidth={1.8} aria-hidden="true" /></span>
                            {showLabels && <span>Logout</span>}
                        </button>
                    )}
                </div>
            </div>
        </aside>
    );
}
