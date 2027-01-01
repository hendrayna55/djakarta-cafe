import { useForm } from '@inertiajs/react';
import { useState } from 'react';
import FormField from '@/Components/Portal/FormField';
import { card, heading, primaryButton } from '@/Components/Portal/styles';
import { useAlert } from '@/Contexts/Global/AlertContext';
import PortalLayout from '@/Layouts/Portal/PortalLayout';

export default function Application({ groups, values }) {
    const { showAlert } = useAlert();
    const [activeTab, setActiveTab] = useState(groups[0].title);
    const fields = groups.flatMap((group) => group.fields);
    const form = useForm(
        Object.fromEntries(
            fields.map(({ name, type }) => [name, type === 'image' ? null : (values[name] ?? '')]),
        ),
    );

    const submit = (event) => {
        event.preventDefault();
        form.post(route('portal.settings.application.update'), {
            preserveScroll: true,
            onSuccess: () => {
                fields
                    .filter((field) => field.type === 'image')
                    .forEach((field) => form.setData(field.name, null));
                showAlert('Pengaturan berhasil disimpan.', { type: 'success' });
            },
            // Buka tab pertama yang memiliki isian salah
            onError: (errors) => {
                const invalid = groups.find((group) =>
                    group.fields.some((field) => errors[field.name]),
                );
                if (invalid) {
                    setActiveTab(invalid.title);
                }
            },
        });
    };

    return (
        <PortalLayout
            title="Setting Aplikasi"
            description="Identitas, teks, foto, dan kontak yang tampil di website."
        >
            <div role="tablist" className="mb-5 flex flex-wrap gap-2">
                {groups.map((group) => (
                    <button
                        key={group.title}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === group.title}
                        onClick={() => setActiveTab(group.title)}
                        className={`rounded-full px-5 py-2 text-sm font-semibold transition ${activeTab === group.title ? 'bg-cafe-secondary text-white' : 'bg-white hover:bg-cafe-surface-soft dark:bg-cafe-dark-card'}`}
                    >
                        {group.title}
                    </button>
                ))}
            </div>

            <form onSubmit={submit} className={`${card} p-7`}>
                {groups.map((group) => (
                    <div key={group.title} role="tabpanel" hidden={activeTab !== group.title}>
                        <h2 className={`${heading} mb-5 text-xl`}>{group.title}</h2>
                        <div className="grid gap-5 lg:grid-cols-2">
                            {group.fields.map((field) => (
                                <FormField
                                    key={field.name}
                                    field={field}
                                    value={form.data[field.name]}
                                    onChange={(value) => form.setData(field.name, value)}
                                    errors={form.errors}
                                    currentImage={
                                        field.type === 'image' && values[field.name]
                                            ? `/website-resource/${values[field.name]}`
                                            : null
                                    }
                                />
                            ))}
                        </div>
                    </div>
                ))}
                <button type="submit" disabled={form.processing} className={`${primaryButton} mt-7`}>
                    {form.processing ? 'Menyimpan...' : 'Simpan pengaturan'}
                </button>
            </form>
        </PortalLayout>
    );
}
