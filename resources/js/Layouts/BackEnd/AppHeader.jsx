import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { ArrowUpRight, Ellipsis, Menu, X } from "lucide-react";
import { useSidebar } from "@/Contexts/BackEnd/SidebarContext";
import { ThemeToggleButton } from "@/Components/BackEnd/common/ThemeToggleButton";
import NotificationDropdown from "@/Components/BackEnd/header/NotificationDropdown";
import UserDropdown from "@/Components/BackEnd/header/UserDropdown";
import getImagePath from "@/Utils/getImagePath";

export default function AppHeader({ title }) {
    const [isApplicationMenuOpen, setApplicationMenuOpen] = useState(false);
    const { isExpanded, isHovered, isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();
    const { props } = usePage();
    const appName = props.sh_variabel?.find((item) => item.code === "nama_aplikasi")?.value || "Kenjipedia";
    const logo = props.sh_variabel?.find((item) => item.code === "logo_aplikasi")?.value;
    const buttonClass = "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-white/80 text-slate-600 shadow-[0_3px_8px_rgba(15,23,42,0.05),inset_0_1px_0_white] transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 motion-reduce:transform-none dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] dark:hover:bg-white/10 dark:hover:text-white";

    return (
        <header className="sticky top-0 z-[60] px-3 pt-3 sm:px-6 lg:pt-4">
            <div className="backend-card relative flex h-16 items-center gap-3 px-3 shadow-[0_12px_30px_-18px_rgba(15,23,42,0.3),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl dark:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-4 lg:gap-5">
                <button type="button" className={buttonClass} onClick={() => window.innerWidth >= 1024 ? toggleSidebar() : toggleMobileSidebar()} aria-label={isMobileOpen ? "Tutup navigasi" : "Toggle navigasi"} aria-controls="backend-sidebar" aria-expanded={isMobileOpen || isExpanded || isHovered}>
                    {isMobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
                </button>

                <Link href="/" className="flex min-w-0 flex-1 items-center gap-2.5 lg:hidden">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-white/10">
                        <img src={logo ? getImagePath(`/backend/images/logo/${logo}`) : getImagePath("/backend/images/logo/logo-kenjipedia-rounded.png")} alt="" className="h-full w-full object-contain" />
                    </span>
                    <span className="truncate text-sm font-bold tracking-tight text-slate-950 dark:text-white">{appName}</span>
                </Link>

                <div className="hidden min-w-0 lg:block">
                    <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                        <span>{appName}</span>
                    </div>
                    <p className="mt-0.5 truncate text-sm font-semibold text-slate-900 dark:text-white">{title}</p>
                </div>

                <Link href="/" className="group ml-auto hidden items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 motion-reduce:transform-none dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white lg:inline-flex">
                    Lihat website
                    <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>

                <button type="button" onClick={() => setApplicationMenuOpen((open) => !open)} className={`${buttonClass} lg:hidden`} aria-label={isApplicationMenuOpen ? "Tutup menu akun" : "Buka menu akun"} aria-expanded={isApplicationMenuOpen} aria-controls="backend-header-actions">
                    <Ellipsis size={20} aria-hidden="true" />
                </button>

                <div className="hidden h-9 w-px bg-slate-200 dark:bg-white/10 lg:block" aria-hidden="true" />
                <div id="backend-header-actions" className={`${isApplicationMenuOpen ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none -translate-y-2 opacity-0"} backend-card absolute inset-x-0 top-[calc(100%+8px)] flex items-center justify-between gap-4 px-4 py-3 shadow-xl backdrop-blur-xl transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none lg:visible lg:pointer-events-auto lg:static lg:translate-y-0 lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:shadow-none lg:backdrop-blur-none dark:lg:bg-transparent dark:lg:shadow-none`}>
                    <div className="flex items-center gap-2">
                        <ThemeToggleButton />
                        <NotificationDropdown />
                    </div>
                    <div className="h-9 w-px bg-slate-200 dark:bg-white/10" aria-hidden="true" />
                    <UserDropdown />
                </div>
            </div>
        </header>
    );
}
