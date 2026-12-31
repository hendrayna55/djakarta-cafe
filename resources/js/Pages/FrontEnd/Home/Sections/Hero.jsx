import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { container, image, Modal, redButton } from './Shared';

const highlights = [
    { value: '850', suffix: '+', label: 'Pelanggan' },
    { value: '120', suffix: '+', label: 'Pilihan Menu' },
    { value: '1', suffix: ' th', label: 'Pengalaman' },
];

export default function Hero() {
    const [video, setVideo] = useState(false);

    return (
        <section
            id="hero"
            className="relative scroll-mt-24 overflow-hidden bg-cafe-surface-soft py-20 dark:bg-cafe-dark-surface lg:py-28"
        >
            <div
                className={`${container} relative grid items-center gap-14 lg:grid-cols-2 lg:gap-16`}
            >
                <div>
                    <p className="inline-flex items-center gap-2 rounded-full border border-cafe-border bg-white px-4 py-2 text-xs font-semibold tracking-wide text-cafe-primary shadow-sm dark:border-cafe-dark-border dark:bg-cafe-dark-raised dark:text-cafe-dark-text">
                        <i
                            className="fas fa-location-dot text-cafe-secondary-dark dark:text-cafe-secondary-light"
                            aria-hidden="true"
                        />
                        #1 Cafe Indonesia di Osaka
                    </p>

                    <p className="mt-7 font-['Dancing_Script',cursive] text-2xl text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        Selamat datang di Djakarta Cafe
                    </p>
                    <h1 className="mt-3 max-w-2xl font-['Playfair_Display',serif] text-[clamp(2.7rem,5.5vw,5rem)] font-black leading-[1.08] text-cafe-primary dark:text-cafe-dark-text">
                        Rasa Indonesia,{' '}
                        <span className="text-cafe-secondary-dark dark:text-cafe-secondary-light">
                            di tengah Osaka.
                        </span>
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-8 text-[#66594d] dark:text-cafe-dark-muted">
                        Temukan suasana Indonesia dan nikmati momen santai bersama orang terdekat di
                        Djakarta Cafe, Osaka.
                    </p>
                    <p lang="ja" className="mt-2 text-sm text-[#786a5d] dark:text-cafe-dark-muted">
                        大阪で楽しむインドネシアの味
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        <Link href={route('order.index')} className={redButton}>
                            <i className="fas fa-utensils" aria-hidden="true" />
                            Lihat Menu
                        </Link>
                        <button
                            type="button"
                            onClick={() => setVideo(true)}
                            className="inline-flex items-center gap-3 rounded-full font-semibold text-cafe-primary transition hover:text-cafe-secondary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-secondary dark:text-cafe-dark-text dark:hover:text-cafe-secondary-light"
                        >
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-cafe-secondary-dark shadow-sm dark:bg-cafe-dark-raised dark:text-cafe-secondary-light">
                                <i className="fas fa-play" aria-hidden="true" />
                            </span>
                            Tonton video contoh
                        </button>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 border-t border-cafe-border pt-6 dark:border-cafe-dark-border">
                        {highlights.map(({ value, suffix, label }) => (
                            <div key={label}>
                                <strong className="block font-['Playfair_Display',serif] text-2xl font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {value}
                                    <span className="text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                        {suffix}
                                    </span>
                                </strong>
                                <span className="text-xs text-[#786a5d] dark:text-cafe-dark-muted">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <figure className="relative mx-auto w-full max-w-[560px]">
                    <img
                        src={image('about1.jpg')}
                        alt="Ilustrasi suasana kafe"
                        className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-[0_24px_60px_rgba(77,48,4,0.18)]"
                    />
                    <figcaption className="mt-4 flex items-center justify-between px-3 text-xs text-[#786a5d] dark:text-cafe-dark-muted">
                        <span>Foto ilustrasi</span>
                        <span>Osaka, Japan</span>
                    </figcaption>
                </figure>
            </div>

            <Modal open={video} onClose={() => setVideo(false)} title="Video contoh">
                <div className="aspect-video">
                    <iframe
                        className="h-full w-full"
                        src={
                            video
                                ? 'https://www.youtube-nocookie.com/embed/RXv_uIN6e-Y?autoplay=1'
                                : undefined
                        }
                        title="Video"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </Modal>
        </section>
    );
}
