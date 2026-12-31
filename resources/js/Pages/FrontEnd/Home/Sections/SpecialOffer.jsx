import { useEffect, useState } from 'react';
import { container, redButton, section } from './Shared';

const duration = 8 * 3600 + 45 * 60 + 30;

export default function SpecialOffer() {
    const [seconds, setSeconds] = useState(duration);

    useEffect(() => {
        const timer = window.setInterval(
            () => setSeconds((value) => (value > 0 ? value - 1 : duration)),
            1000,
        );
        return () => window.clearInterval(timer);
    }, []);

    const parts = [
        [Math.floor(seconds / 3600), 'Jam'],
        [Math.floor(seconds / 60) % 60, 'Menit'],
        [seconds % 60, 'Detik'],
    ];

    return (
        <section id="special" className={`${section} bg-cafe-primary text-white`}>
            <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
                <div>
                    <p className="font-['Dancing_Script',cursive] text-[1.35rem] text-cafe-tan">
                        Kabar spesial
                    </p>
                    <h2 className="mt-2 font-['Playfair_Display',serif] text-[clamp(2.3rem,5vw,3.8rem)] font-black leading-[1.1]">
                        Ada yang istimewa untuk Anda
                    </h2>
                    <p className="mt-5 max-w-lg text-[0.93rem] leading-[1.8] text-white/80">
                        Bagian ini masih merupakan contoh tampilan promo dan belum menampilkan
                        penawaran yang berlaku.
                    </p>
                    <a href="#menu" className={`${redButton} mt-7`}>
                        <i className="fas fa-utensils" aria-hidden="true" />
                        Lihat contoh menu
                    </a>
                </div>
                <div className="rounded-[18px] border border-white/15 bg-white/[0.07] p-7 text-center">
                    <p className="text-sm text-white/75">
                        Contoh penghitung waktu · bukan promo aktif
                    </p>
                    <div className="mt-5 flex justify-center gap-[14px]">
                        {parts.map(([value, label]) => (
                            <div
                                key={label}
                                className="min-w-[72px] rounded-[11px] border border-white/10 bg-white/[0.07] px-[18px] py-[13px]"
                            >
                                <strong className="block font-['Playfair_Display',serif] text-[2.1rem] font-black leading-none">
                                    {String(value).padStart(2, '0')}
                                </strong>
                                <span className="mt-2 block text-xs text-white/70">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
