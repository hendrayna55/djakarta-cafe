import PrimaryButton from '@/Components/Global/PrimaryButton';
import GuestLayout, { authButtonClassName } from '@/Layouts/Global/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (event) => {
        event.preventDefault();

        post(route('verification.send'));
    };

    return (
        <GuestLayout>
            <Head title="Verifikasi email" />

            <div className="mb-7">
                <h1 className="text-3xl font-semibold tracking-[-0.035em] text-slate-900 dark:text-white sm:text-[2.1rem]">
                    Periksa email Anda.
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Klik tautan verifikasi yang telah kami kirim ke email Anda. Jika belum
                    menerimanya, Anda dapat meminta tautan baru.
                </p>
            </div>

            {status === 'verification-link-sent' && (
                <div
                    role="status"
                    className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200"
                >
                    Tautan verifikasi baru telah dikirim ke alamat email Anda.
                </div>
            )}

            <form onSubmit={submit}>
                <PrimaryButton className={authButtonClassName} disabled={processing}>
                    {processing ? 'Mengirim tautan...' : 'Kirim ulang email verifikasi'}
                </PrimaryButton>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="font-semibold text-cafe-secondary-dark hover:text-cafe-primary-dark focus:outline-none focus-visible:underline dark:text-cafe-secondary-light dark:hover:text-cafe-tan"
                >
                    Keluar
                </Link>
            </p>
        </GuestLayout>
    );
}
