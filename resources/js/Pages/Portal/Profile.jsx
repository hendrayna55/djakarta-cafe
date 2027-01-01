import { useForm, usePage } from '@inertiajs/react';
import FormField from '@/Components/Portal/FormField';
import { card, heading, muted, primaryButton } from '@/Components/Portal/styles';
import { useAlert } from '@/Contexts/Global/AlertContext';
import PortalLayout from '@/Layouts/Portal/PortalLayout';

const fields = [
    { name: 'first_name', label: 'Nama depan', type: 'text' },
    { name: 'last_name', label: 'Nama belakang', type: 'text' },
    { name: 'username', label: 'Username', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
];

const roles = { 1: 'Superadmin', 2: 'Admin', 3: 'Staff', 4: 'Member' };

export default function Profile() {
    const { user } = usePage().props.auth;
    const { showAlert } = useAlert();
    const form = useForm({
        first_name: user.first_name ?? '',
        last_name: user.last_name ?? '',
        username: user.username ?? '',
        email: user.email ?? '',
    });

    const submit = (event) => {
        event.preventDefault();
        form.patch(route('portal.profile.update'), {
            preserveScroll: true,
            onSuccess: () => showAlert('Profil berhasil diperbarui.', { type: 'success' }),
        });
    };

    return (
        <PortalLayout title="Profile" description="Informasi diri yang terhubung dengan akun Anda.">
            <div className="grid items-start gap-6 lg:grid-cols-[300px_1fr]">
                <section className={`${card} p-7 text-center`}>
                    <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-cafe-secondary to-cafe-earth text-4xl font-semibold uppercase text-white">
                        {user.name.charAt(0)}
                    </span>
                    <h2 className={`${heading} mt-4 text-xl`}>{user.name}</h2>
                    <p className={`text-sm ${muted}`}>{user.email}</p>
                    <span className="mt-3 inline-block rounded-full bg-cafe-selection px-4 py-1 text-xs font-semibold text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan">
                        {roles[user.role] ?? 'Member'}
                    </span>
                </section>

                <form onSubmit={submit} className={`${card} p-7`}>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {fields.map((field) => (
                            <FormField
                                key={field.name}
                                field={field}
                                value={form.data[field.name]}
                                onChange={(value) => form.setData(field.name, value)}
                                errors={form.errors}
                            />
                        ))}
                    </div>
                    <button type="submit" disabled={form.processing} className={`${primaryButton} mt-7`}>
                        Simpan profil
                    </button>
                </form>
            </div>
        </PortalLayout>
    );
}
