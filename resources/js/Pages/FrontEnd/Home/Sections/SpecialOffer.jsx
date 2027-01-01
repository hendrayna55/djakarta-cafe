import { useEffect, useState } from 'react';
import VariableText from '@/Components/Global/VariableText';
import { container, redButton, section, useContent } from './Shared';

/** Sisa detik menuju waktu berakhir promo (zona waktu Osaka). */
function secondsUntil(endsAt) {
    if (!endsAt) {
        return 0;
    }

    return Math.max(0, Math.floor((new Date(`${endsAt}+09:00`) - Date.now()) / 1000));
}

export default function SpecialOffer() {
    const { settings } = useContent();
    const endsAt = settings.promo_ends_at;
    const [seconds, setSeconds] = useState(() => secondsUntil(endsAt));

    useEffect(() => {
        const timer = window.setInterval(() => setSeconds(secondsUntil(endsAt)), 1000);
        return () => window.clearInterval(timer);
    }, [endsAt]);

    // Promo disembunyikan jika judulnya kosong atau waktunya sudah lewat
    if (!settings.promo_title || (endsAt && seconds === 0)) {
        return null;
    }

    const parts = [
        [Math.floor(seconds / 86400), 'Hari'],
        [Math.floor(seconds / 3600) % 24, 'Jam'],
        [Math.floor(seconds / 60) % 60, 'Menit'],
        [seconds % 60, 'Detik'],
    ];

    return (
        <section id="special" className={`${section} bg-cafe-primary text-white`}>
            <div
                className={`${container} grid items-center gap-12 ${endsAt ? 'lg:grid-cols-2' : 'text-center'}`}
            >
                <div>
                    <p className="font-['Dancing_Script',cursive] text-[1.35rem] text-cafe-tan">
                        Kabar spesial
                    </p>
                    <h2 className="mt-2 font-['Playfair_Display',serif] text-[clamp(2.3rem,5vw,3.8rem)] font-black leading-[1.1]">
                        {settings.promo_title}
                    </h2>
                    <VariableText
                        code="promo_text"
                        value={settings.promo_text}
                        className={`mt-5 max-w-lg text-[0.93rem] leading-[1.8] text-white/80 ${endsAt ? '' : 'mx-auto'}`}
                    />
                    <a href="#menu" className={`${redButton} mt-7`}>
                        <i className="fas fa-utensils" aria-hidden="true" />
                        Lihat menu
                    </a>
                </div>
                {endsAt && (
                    <div className="rounded-[18px] border border-white/15 bg-white/[0.07] p-7 text-center">
                        <p className="text-sm text-white/75">Promo berakhir dalam</p>
                        <div className="mt-5 flex flex-wrap justify-center gap-[14px]">
                            {parts.map(([value, label]) => (
                                <div
                                    key={label}
                                    className="min-w-[72px] rounded-[11px] border border-white/10 bg-white/[0.07] px-[18px] py-[13px]"
                                >
                                    <strong className="block font-['Playfair_Display',serif] text-[2.1rem] font-black leading-none">
                                        {String(value).padStart(2, '0')}
                                    </strong>
                                    <span className="mt-2 block text-xs text-white/70">
                                        {label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
