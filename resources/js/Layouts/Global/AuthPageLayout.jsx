import '../../../css/App_saasland.css';
import '../../../css/index_saasland.css';

import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight, Check, Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { StateProvider } from '@/Contexts/FrontEnd/StateProvider';
import ThemeToggle from '@/Components/Global/ThemeToggle';

export default function AuthPageLayout({ title, header = '', description, children }) {
    const {props} = usePage();
    const sh_variabel = props?.sh_variabel ?? [];
    const app_name = sh_variabel.find(item => item.code === 'nama_aplikasi')?.value ?? '';
    const logo_aplikasi = sh_variabel.find(item => item.code === "logo_aplikasi")?.value ?? '';
    
    return (
        <StateProvider>
            <Head title={title}>
                <link rel="icon" type="image/png" href={`/website-resource/backend/images/logo/${logo_aplikasi}`} />
            </Head>
            <div className="min-h-screen bg-cafe-surface font-sans text-slate-900 transition-colors duration-300 dark:bg-cafe-dark dark:text-slate-100">
                <main className="relative isolate flex min-h-screen items-center overflow-hidden px-4 py-8 sm:px-6 sm:py-12">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-red-300/30 blur-[110px] dark:bg-red-600/15" />
                        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-red-200/40 blur-[110px] dark:bg-red-500/10" />
                    </div>
                    <div className="mx-auto w-full max-w-6xl">
                        <div className="mb-7 flex items-center justify-between gap-4">
                            <Link href="/" className="inline-flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                                <img src={`/website-resource/backend/images/logo/${logo_aplikasi}`} alt="" className="h-10 w-10 rounded-full shadow-md shadow-red-600/15" />
                                <span className="text-lg font-bold tracking-tight text-slate-950 dark:text-white">{app_name}</span>
                            </Link>
                            <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-red-600 dark:text-slate-300 dark:hover:text-red-300">
                                <ArrowLeft size={16} aria-hidden="true" /> <span className="hidden sm:inline">Kembali ke Home</span><span className="sm:hidden">Home</span>
                            </Link>
                        </div>

                        <div className="grid overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 shadow-2xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-cafe-dark-card/90 dark:shadow-black/25 lg:grid-cols-[0.9fr_1.1fr]">
                            <aside className="relative hidden overflow-hidden bg-gradient-to-br from-cafe-primary via-cafe-primary-dark to-cafe-dark p-10 text-white lg:flex lg:flex-col lg:justify-between">
                                <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
                                <div aria-hidden="true" className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
                                <div className="relative">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold tracking-wide text-red-100"><Sparkles size={14} aria-hidden="true" /> PORTAL {app_name}</span>
                                    <h2 className="mt-10 max-w-sm text-4xl font-semibold leading-tight tracking-tight">Satu langkah menuju pengalaman digital yang lebih baik.</h2>
                                    <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">Kelola kebutuhan Anda bersama {app_name} dalam satu tempat yang mudah dan nyaman.</p>
                                </div>
                                <div className="relative mt-16 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/20 text-red-200"><ShieldCheck size={22} aria-hidden="true" /></span>
                                        <div><p className="text-sm font-semibold">Akun Anda, tetap terlindungi</p><p className="mt-1 text-xs text-slate-300">Akses yang aman untuk setiap langkah.</p></div>
                                    </div>
                                    <div className="mt-5 flex items-center gap-2 text-xs text-slate-300"><Check size={14} className="text-emerald-300" aria-hidden="true" /> Dibuat untuk mendukung perjalanan digital Anda</div>
                                </div>
                            </aside>
                            <section className="px-6 py-9 sm:px-10 sm:py-12 lg:px-14">
                                <div className="mx-auto w-full max-w-md">
                                    <div className="mb-8">
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 dark:border-red-400/20 dark:bg-red-400/10 dark:text-red-300"><Sparkles size={13} aria-hidden="true" /> {app_name}</span>
                                        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">{header}</h1>
                                        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
                                    </div>
                                    {children}
                                </div>
                            </section>
                        </div>
                        <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">{app_name} &middot; Partner digital untuk bisnis yang bertumbuh</p>
                    </div>
                </main>
                <ThemeToggle />
            </div>
        </StateProvider>
    );
}

export function AuthField({ label, name, type = 'text', value, onChange, error, autoComplete, autoFocus = false, placeholder }) {
    const [visible, setVisible] = useState(false);
    const isPassword = type === 'password';

    return (
        <div>
            <label htmlFor={name} className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">{label}</label>
            <div className="relative">
                <input
                    id={name} name={name} type={isPassword && visible ? 'text' : type} value={value}
                    onChange={onChange} autoComplete={autoComplete} autoFocus={autoFocus} placeholder={placeholder}
                    required aria-invalid={Boolean(error)} aria-describedby={error ? `${name}-error` : undefined}
                    className={`block w-full rounded-xl border border-slate-300 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-red-500 focus:ring-red-500 dark:border-white/15 dark:bg-slate-900/40 dark:text-white dark:placeholder:text-slate-500 ${isPassword ? 'pr-12' : ''}`}
                />
                {isPassword && <button type="button" onClick={() => setVisible(!visible)} aria-label={`${visible ? 'Sembunyikan' : 'Tampilkan'} ${label.toLowerCase()}`} aria-pressed={visible} className="absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600">
                    {visible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>}
            </div>
            {error && <p id={`${name}-error`} role="alert" className="mt-2 text-sm text-red-600 dark:text-red-300">{error}</p>}
        </div>
    );
}

export function AuthButton({ children, processing }) {
    return <button type="submit" disabled={processing} className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cafe-secondary px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cafe-secondary/20 transition-all hover:-translate-y-0.5 hover:bg-cafe-secondary-dark active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cafe-secondary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-cafe-dark-card">{processing ? 'Memproses...' : children}<ArrowUpRight size={17} aria-hidden="true" /></button>;
}

export function AuthStatus({ children }) {
    return children && <div role="status" className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{children}</div>;
}

export function GoogleLink({ label }) {
    return <>
        <a href={route('socialite.redirect', 'google')} className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:bg-red-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M18.7511 10.1944C18.7511 9.47495 18.6915 8.94995 18.5626 8.40552H10.1797V11.6527H15.1003C15.0011 12.4597 14.4654 13.675 13.2749 14.4916L13.2582 14.6003L15.9087 16.6126L16.0924 16.6305C17.7788 15.1041 18.7511 12.8583 18.7511 10.1944Z" fill="#4285F4" />
                <path d="M10.1788 18.75C12.5895 18.75 14.6133 17.9722 16.0915 16.6305L13.274 14.4916C12.5201 15.0068 11.5081 15.3666 10.1788 15.3666C7.81773 15.3666 5.81379 13.8402 5.09944 11.7305L4.99473 11.7392L2.23868 13.8295L2.20264 13.9277C3.67087 16.786 6.68674 18.75 10.1788 18.75Z" fill="#34A853" />
                <path d="M5.10014 11.7305C4.91165 11.186 4.80257 10.6027 4.80257 9.99992C4.80257 9.3971 4.91165 8.81379 5.09022 8.26935L5.08523 8.1534L2.29464 6.02954L2.20333 6.0721C1.5982 7.25823 1.25098 8.5902 1.25098 9.99992C1.25098 11.4096 1.5982 12.7415 2.20333 13.9277L5.10014 11.7305Z" fill="#FBBC05" />
                <path d="M10.1789 4.63331C11.8554 4.63331 12.9864 5.34303 13.6312 5.93612L16.1511 3.525C14.6035 2.11528 12.5895 1.25 10.1789 1.25C6.68676 1.25 3.67088 3.21387 2.20264 6.07218L5.08953 8.26943C5.81381 6.15972 7.81776 4.63331 10.1789 4.63331Z" fill="#EB4335" />
            </svg>
            {label}
        </a>
        <div className="my-6 flex items-center gap-3 text-xs text-slate-400"><span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />atau dengan email<span className="h-px flex-1 bg-slate-200 dark:bg-white/10" /></div>
    </>;
}
