import InputError from '@/Components/Global/InputError';
import InputLabel from '@/Components/Global/InputLabel';
import PasswordInput from '@/Components/Global/PasswordInput';
import PrimaryButton from '@/Components/Global/PrimaryButton';
import GuestLayout, {
    authButtonClassName,
    authInputClassName,
    authLabelClassName,
} from '@/Layouts/Global/GuestLayout';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (event) => {
        event.preventDefault();

        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Konfirmasi kata sandi" />

            <div className="mb-7">
                <h1 className="text-3xl font-semibold tracking-[-0.035em] text-slate-900 dark:text-white sm:text-[2.1rem]">
                    Konfirmasi kata sandi.
                </h1>
                <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Demi keamanan akun, masukkan kata sandi Anda sebelum melanjutkan.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-5">
                <div>
                    <InputLabel
                        htmlFor="password"
                        value="Kata sandi"
                        className={authLabelClassName}
                    />
                    <PasswordInput
                        id="password"
                        name="password"
                        value={data.password}
                        className={authInputClassName}
                        wrapperClassName="mt-2"
                        autoComplete="current-password"
                        placeholder="Masukkan kata sandi"
                        isFocused
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? 'password-error' : undefined}
                        onChange={(event) => setData('password', event.target.value)}
                    />
                    <InputError id="password-error" message={errors.password} className="mt-2" />
                </div>

                <PrimaryButton className={authButtonClassName} disabled={processing}>
                    {processing ? 'Memeriksa kata sandi...' : 'Konfirmasi'}
                </PrimaryButton>
            </form>
        </GuestLayout>
    );
}
