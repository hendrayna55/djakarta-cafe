import { useForm } from '@inertiajs/react';
import FormField from '@/Components/Portal/FormField';
import { card, heading, muted, primaryButton, secondaryButton } from '@/Components/Portal/styles';
import { useAlert } from '@/Contexts/Global/AlertContext';
import PortalLayout from '@/Layouts/Portal/PortalLayout';

const passwordFields = [
    { name: 'current_password', label: 'Password saat ini', type: 'password' },
    { name: 'password', label: 'Password baru', type: 'password' },
    { name: 'password_confirmation', label: 'Ulangi password baru', type: 'password' },
];

function PasswordForm() {
    const { showAlert } = useAlert();
    const form = useForm({ current_password: '', password: '', password_confirmation: '' });

    const submit = (event) => {
        event.preventDefault();
        form.put(route('password.update'), {
            preserveScroll: true,
            errorBag: 'updatePassword',
            onSuccess: () => {
                form.reset();
                showAlert('Password berhasil diganti.', { type: 'success' });
            },
        });
    };

    return (
        <form onSubmit={submit} className={`${card} space-y-5 p-7`}>
            <h2 className={`${heading} text-xl`}>Ganti password</h2>
            {passwordFields.map((field) => (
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

function DeleteAccountForm() {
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
            <FormField
                field={{ name: 'password', label: 'Konfirmasi dengan password', type: 'password' }}
                value={form.data.password}
                onChange={(value) => form.setData('password', value)}
                errors={form.errors}
            />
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

export default function Account() {
    return (
        <PortalLayout title="Setting Akun" description="Keamanan dan pengelolaan akun Anda.">
            <div className="grid items-start gap-6 lg:grid-cols-2">
                <PasswordForm />
                <DeleteAccountForm />
            </div>
        </PortalLayout>
    );
}
