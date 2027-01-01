import InputError from '@/Components/Global/InputError';
import InputLabel from '@/Components/Global/InputLabel';
import PasswordInput from '@/Components/Global/PasswordInput';
import PrimaryButton from '@/Components/Global/PrimaryButton';
import TextInput from '@/Components/Global/TextInput';
import GuestLayout, {
    authButtonClassName,
    authInputClassName,
    authLabelClassName,
} from '@/Layouts/Global/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();

        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Buat kata sandi baru" />

            <div className="mb-7">
                <h1 className="text-3xl font-semibold tracking-[-0.035em] text-slate-900 dark:text-white sm:text-[2.1rem]">
                    Buat kata sandi baru.
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Masukkan alamat email akun dan kata sandi baru Anda.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel htmlFor="email" value="Email" className={authLabelClassName} />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className={`mt-2 ${authInputClassName}`}
                        autoComplete="username"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        onChange={(event) => setData('email', event.target.value)}
                    />
                    <InputError id="email-error" message={errors.email} className="mt-2" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password"
                        value="Kata sandi baru"
                        className={authLabelClassName}
                    />
                    <PasswordInput
                        id="password"
                        name="password"
                        value={data.password}
                        className={authInputClassName}
                        wrapperClassName="mt-2"
                        autoComplete="new-password"
                        placeholder="Buat kata sandi"
                        isFocused
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? 'password-error' : undefined}
                        onChange={(event) => setData('password', event.target.value)}
                    />
                    <InputError id="password-error" message={errors.password} className="mt-2" />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password_confirmation"
                        value="Ulangi kata sandi"
                        className={authLabelClassName}
                    />
                    <PasswordInput
                        id="password_confirmation"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className={authInputClassName}
                        wrapperClassName="mt-2"
                        autoComplete="new-password"
                        placeholder="Ulangi kata sandi"
                        aria-invalid={Boolean(errors.password_confirmation)}
                        aria-describedby={
                            errors.password_confirmation ? 'password-confirmation-error' : undefined
                        }
                        onChange={(event) => setData('password_confirmation', event.target.value)}
                    />
                    <InputError
                        id="password-confirmation-error"
                        message={errors.password_confirmation}
                        className="mt-2"
                    />
                </div>

                <PrimaryButton className={authButtonClassName} disabled={processing}>
                    {processing ? 'Menyimpan kata sandi...' : 'Simpan kata sandi'}
                </PrimaryButton>
            </form>

            <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
                <Link
                    href={route('login')}
                    className="font-semibold text-cafe-secondary-dark hover:text-cafe-primary-dark focus:outline-none focus-visible:underline dark:text-cafe-secondary-light dark:hover:text-cafe-tan"
                >
                    Kembali ke login
                </Link>
            </p>
        </GuestLayout>
    );
}
