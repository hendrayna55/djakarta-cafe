import { Link, usePage } from '@inertiajs/react';
import VariableText from '@/Components/Global/VariableText';

export const authInputClassName =
    '!block !w-full !rounded-xl !border-cafe-border !bg-cafe-tertiary/50 !px-4 !py-3 !text-sm !text-slate-900 !shadow-none placeholder:!text-slate-400 focus:!border-cafe-secondary focus:!ring-4 focus:!ring-cafe-secondary/10 dark:!border-slate-700 dark:!bg-cafe-dark dark:!text-slate-100 dark:placeholder:!text-slate-500 dark:focus:!border-cafe-secondary-light dark:focus:!ring-cafe-secondary-light/10';

export const authButtonClassName =
    '!w-full !justify-center !rounded-xl !bg-gradient-to-r !from-cafe-secondary !to-cafe-secondary-dark !px-5 !py-3.5 !text-sm !font-semibold !normal-case !tracking-normal !shadow-[0_10px_24px_rgba(77,48,4,0.24)] hover:!from-cafe-secondary-dark hover:!to-cafe-secondary-dark focus:!ring-cafe-secondary-light/50 dark:!from-cafe-secondary dark:!to-cafe-secondary-dark dark:!text-white';

export const authLabelClassName =
    '!text-sm !font-semibold !text-slate-700 dark:!text-slate-300';

function CafeDetails({ address, hours, email }) {
    if (!address && !hours && !email) {
        return null;
    }

    return (
        <div className="space-y-3 text-sm leading-6">
            {address && (
                <div>
                    <p className="font-semibold">Alamat</p>
                    <VariableText code="alamat" className="opacity-80" />
                </div>
            )}
            {hours && (
                <div>
                    <p className="font-semibold">Jam operasional</p>
                    <VariableText code="jam_operasional" className="opacity-80" />
                </div>
            )}
            {email && (
                <div>
                    <p className="font-semibold">Hubungi kami</p>
                    <a className="break-all underline underline-offset-4" href={`mailto:${email}`}>
                        {email}
                    </a>
                </div>
            )}
        </div>
    );
}

export default function GuestLayout({ children }) {
    const { sh_variabel = [] } = usePage().props;
    const getValue = (code) => sh_variabel.find((item) => item.code === code)?.value ?? '';
    const appName = getValue('nama_aplikasi');
    const japaneseName = getValue('japanese_apps_name');
    const logo = getValue('logo_aplikasi');
    const description = getValue('deskripsi_aplikasi');
    const address = getValue('alamat');
    const hours = getValue('jam_operasional');
    const email = getValue('email_official');

    const brand = (
        <Link
            href="/"
            className="inline-flex w-fit items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-cafe-secondary"
        >
            {logo && (
                <img
                    src={`/website-resource/${logo}`}
                    alt=""
                    className="h-12 w-12 rounded-xl object-cover"
                />
            )}
            <span>
                <span className="block text-base font-semibold">{appName || 'Beranda'}</span>
                {japaneseName && (
                    <span lang="ja" className="mt-0.5 block text-xs opacity-75">
                        {japaneseName}
                    </span>
                )}
            </span>
        </Link>
    );

    return (
        <div className="auth-guest-layout min-h-screen bg-cafe-surface text-slate-900 dark:bg-cafe-dark dark:text-slate-100">
            <div className="mx-auto flex min-h-screen max-w-[1440px] items-center px-3 py-6 pb-24 sm:px-6 sm:py-10 sm:pb-24 lg:px-10 lg:py-12">
                <div className="grid w-full overflow-hidden rounded-[28px] border border-cafe-border bg-white shadow-[0_28px_90px_-40px_rgba(77,48,4,0.34)] dark:border-cafe-dark-border dark:bg-cafe-dark-surface lg:min-h-[690px] lg:grid-cols-[0.92fr_1.08fr]">
                    <aside className="hidden flex-col bg-cafe-primary p-10 text-cafe-tertiary lg:flex xl:p-14">
                        {brand}

                        <div className="my-auto py-10">
                            {appName && (
                                <p className="max-w-md text-4xl font-semibold leading-tight xl:text-5xl">
                                    Selamat datang di {appName}.
                                </p>
                            )}
                            {description && (
                                <VariableText
                                    code="deskripsi_aplikasi"
                                    className="mt-5 max-w-md text-base leading-7 text-cafe-tertiary/85"
                                />
                            )}
                            <figure className="mt-8 max-w-md">
                                <img
                                    src="/website-resource/frontend/images/about2.jpg"
                                    alt=""
                                    className="h-44 w-full rounded-2xl object-cover"
                                />
                                <figcaption className="mt-2 text-xs text-cafe-tertiary/70">
                                    Foto ilustrasi
                                </figcaption>
                            </figure>
                        </div>

                        <CafeDetails address={address} hours={hours} email={email} />
                    </aside>

                    <main className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-16">
                        <div className="w-full max-w-[430px]">
                            <div className="mb-8 lg:hidden">
                                {brand}
                                {description && (
                                    <VariableText
                                        code="deskripsi_aplikasi"
                                        className="mt-4 text-sm leading-6 text-slate-600 dark:text-cafe-dark-muted"
                                    />
                                )}
                            </div>

                            {children}

                            {(address || hours || email) && (
                                <div className="mt-10 border-t border-cafe-border pt-6 text-slate-600 dark:border-cafe-dark-border dark:text-cafe-dark-muted lg:hidden">
                                    <CafeDetails address={address} hours={hours} email={email} />
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
