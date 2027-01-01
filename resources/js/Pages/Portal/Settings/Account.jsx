import { useForm } from '@inertiajs/react';
import FormField from '@/Components/Portal/FormField';
import { card, heading, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';
import { useAlert } from '@/Contexts/Global/AlertContext';
import PortalLayout from '@/Layouts/Portal/PortalLayout';

const newPasswordFields = [
    { name: 'password', label: 'Password baru', type: 'password' },
    { name: 'password_confirmation', label: 'Ulangi password baru', type: 'password' },
];

const currentPasswordField = {
    name: 'current_password',
    label: 'Password saat ini',
    type: 'password',
};

function PasswordForm({ hasPassword }) {
    const { showAlert } = useAlert();
    const form = useForm({ current_password: '', password: '', password_confirmation: '' });
    const fields = hasPassword ? [currentPasswordField, ...newPasswordFields] : newPasswordFields;

    const submit = (event) => {
        event.preventDefault();
        form.put(route('password.update'), {
            preserveScroll: true,
            errorBag: 'updatePassword',
            onSuccess: () => {
                form.reset();
                showAlert(
                    hasPassword ? 'Password berhasil diganti.' : 'Password berhasil dibuat.',
                    { type: 'success' },
                );
            },
        });
    };

    return (
        <form onSubmit={submit} className={`${card} space-y-5 p-7`}>
            <div>
                <h2 className={`${heading} text-xl`}>
                    {hasPassword ? 'Ganti password' : 'Buat password'}
                </h2>
                {!hasPassword && (
                    <p className={`mt-1 text-sm ${muted}`}>
                        Anda masuk dengan Google. Buat password agar bisa juga masuk dengan email.
                    </p>
                )}
            </div>
            {fields.map((field) => (
                <FormField
                    key={field.name}
                    field={field}
                    value={form.data[field.name]}
                    onChange={(value) => form.setData(field.name, value)}
                    errors={form.errors}
                />
            ))}
            <button type="submit" disabled={form.processing} className={primaryButton}>
                Simpan password
            </button>
        </form>
    );
}

function DeleteAccountForm({ hasPassword }) {
    const form = useForm({ password: '' });

    const submit = (event) => {
        event.preventDefault();
        if (window.confirm('Akun akan dihapus permanen. Lanjutkan?')) {
            form.delete(route('portal.profile.destroy'), { preserveScroll: true });
        }
    };

    return (
        <form onSubmit={submit} className={`${card} space-y-5 border-cafe-secondary/40 p-7`}>
            <div>
                <h2 className={`${heading} text-xl`}>Hapus akun</h2>
                <p className={`mt-1 text-sm ${muted}`}>
                    Akun yang dihapus tidak dapat dikembalikan.
                </p>
            </div>
            {hasPassword ? (
                <FormField
                    field={{
                        name: 'password',
                        label: 'Konfirmasi dengan password',
                        type: 'password',
                    }}
                    value={form.data.password}
                    onChange={(value) => form.setData('password', value)}
                    errors={form.errors}
                />
            ) : (
                <p className={`text-sm ${muted}`}>
                    Buat password terlebih dahulu untuk bisa menghapus akun.
                </p>
            )}
            <button
                type="submit"
                disabled={form.processing || !form.data.password}
                className={`${secondaryButton} !text-cafe-secondary`}
            >
                <i className="fas fa-trash-alt" aria-hidden="true" />
                Hapus akun saya
            </button>
        </form>
    );
}

export default function Account({ hasPassword }) {
    return (
        <PortalLayout title="Setting Akun" description="Keamanan dan pengelolaan akun Anda.">
            <div className="grid items-start gap-6 lg:grid-cols-2">
                <PasswordForm hasPassword={hasPassword} />
                <DeleteAccountForm hasPassword={hasPassword} />
            </div>
        </PortalLayout>
    );
}
