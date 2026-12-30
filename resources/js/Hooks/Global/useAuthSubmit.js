import { useRef, useState } from 'react';

export default function useAuthSubmit(form, routeName, passwordFields) {
    const [refreshing, setRefreshing] = useState(false);
    const [refreshError, setRefreshError] = useState('');
    const submitting = useRef(false);

    async function submit(event) {
        event.preventDefault();
        if (submitting.current) return;

        submitting.current = true;
        setRefreshing(true);
        setRefreshError('');

        try {
            const response = await fetch(route('csrf.refresh', undefined, false), {
                credentials: 'same-origin',
                cache: 'no-store',
            });

            if (response.status !== 204) {
                throw new Error(`CSRF refresh failed with status ${response.status}`);
            }
        } catch (error) {
            console.error('Tidak dapat memperbarui sesi:', error);
            setRefreshError('Tidak dapat memperbarui sesi. Periksa koneksi Anda dan coba lagi.');
            submitting.current = false;
            setRefreshing(false);
            return;
        }

        let sessionExpired = false;
        form.post(route(routeName), {
            onError: (errors) => {
                sessionExpired = Boolean(errors.session);
            },
            onFinish: () => {
                if (!sessionExpired) form.reset(...passwordFields);
                submitting.current = false;
                setRefreshing(false);
            },
        });
    }

    return { submit, processing: refreshing || form.processing, error: refreshError || form.errors.session };
}
