import { router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const steps = [
    { label: 'Verifikasi', icon: 'fa-cash-register' },
    { label: 'Diproses', icon: 'fa-mug-hot' },
    { label: 'Selesai', icon: 'fa-concierge-bell' },
    { label: 'Dibayar', icon: 'fa-receipt' },
];

const statusSteps = { waiting: 0, processing: 1, done: 2 };

function Countdown({ expiresAt }) {
    const remaining = () => Math.max(0, Math.round((new Date(expiresAt) - Date.now()) / 1000));
    const [seconds, setSeconds] = useState(remaining);

    useEffect(() => {
        const timer = setInterval(() => setSeconds(remaining()), 1000);

        return () => clearInterval(timer);
    }, [expiresAt]);

    useEffect(() => {
        if (seconds === 0) {
            router.reload({ only: ['order'] });
        }
    }, [seconds]);

    return (
        <strong className="tabular-nums">
            {Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}
        </strong>
    );
}

export default function OrderStatus({ order }) {
    const activeStep = order.isPaid ? 3 : (statusSteps[order.status] ?? -1);

    return (
        <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#777] dark:text-cafe-dark-muted">
                Nomor order
            </p>
            <p className="break-all font-['Playfair_Display',serif] text-3xl font-black sm:text-4xl">
                {order.code}
            </p>
            <p role="status" className="mt-1 font-semibold">
                {order.isPaid ? 'Lunas' : order.statusLabel}
            </p>

            {order.confirmCode && (
                <div className="mx-auto mt-5 max-w-xs rounded-2xl border-2 border-dashed border-cafe-secondary/50 px-4 py-4">
                    <p className="text-xs text-[#777] dark:text-cafe-dark-muted">Kode konfirmasi</p>
                    <p className="font-['Playfair_Display',serif] text-6xl font-black tracking-widest text-cafe-secondary dark:text-cafe-secondary-light">
                        {order.confirmCode}
                    </p>
                </div>
            )}

            {order.status === 'waiting' && (
                <p className="mx-auto mt-4 max-w-sm rounded-2xl bg-cafe-selection px-4 py-3 text-sm text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan">
                    Silahkan ke kasir untuk verifikasi pesanan. Berlaku{' '}
                    <Countdown expiresAt={order.expiresAt} /> lagi.
                </p>
            )}
            {order.status === 'done' && !order.isPaid && (
                <p className="mx-auto mt-4 max-w-sm rounded-2xl bg-cafe-selection px-4 py-3 text-sm text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-tan">
                    Pesanan sudah selesai. Silakan lakukan pembayaran di kasir.
                </p>
            )}

            {activeStep >= 0 && (
                <ol className="mt-6 flex justify-between">
                    {steps.map((step, index) => (
                        <li
                            key={step.label}
                            aria-current={index === activeStep ? 'step' : undefined}
                            className="flex flex-1 flex-col items-center gap-2 text-xs"
                        >
                            <span
                                className={`flex h-10 w-10 items-center justify-center rounded-full ${index <= activeStep ? 'bg-cafe-secondary text-white' : 'bg-cafe-surface text-cafe-earth dark:bg-cafe-dark'}`}
                            >
                                <i className={`fas ${step.icon}`} aria-hidden="true" />
                            </span>
                            <span className={index <= activeStep ? 'font-semibold' : ''}>
                                {step.label}
                            </span>
                        </li>
                    ))}
                </ol>
            )}
        </div>
    );
}
