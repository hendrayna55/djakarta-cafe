import { Link } from '@inertiajs/react';
import { useState } from 'react';
import VariableText from '@/Components/Global/VariableText';
import { container, Modal, redButton, useContent } from './Shared';

export default function Hero() {
    const [video, setVideo] = useState(false);
    const { settings } = useContent();
    const highlights = [1, 2, 3]
        .map((number) => ({
            value: settings[`hero_stat_${number}_value`],
            label: settings[`hero_stat_${number}_label`],
        }))
        .filter((highlight) => highlight.value);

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
                        {settings.hero_badge}
                    </p>

                    <p className="mt-7 font-['Dancing_Script',cursive] text-2xl text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        Selamat datang di {settings.nama_aplikasi}
                    </p>
                    <h1 className="mt-3 max-w-2xl font-['Playfair_Display',serif] text-[clamp(2.7rem,5.5vw,5rem)] font-black leading-[1.08] text-cafe-primary dark:text-cafe-dark-text">
                        {settings.hero_title}{' '}
                        <span className="text-cafe-secondary-dark dark:text-cafe-secondary-light">
                            {settings.hero_title_accent}
                        </span>
                    </h1>
                    <VariableText
                        code="teks_hero"
                        value={settings.teks_hero}
                        className="mt-6 max-w-xl text-base leading-8 text-[#66594d] dark:text-cafe-dark-muted"
                    />
                    <p lang="ja" className="mt-2 text-sm text-[#786a5d] dark:text-cafe-dark-muted">
                        大阪で楽しむインドネシアの味
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        <Link href={route('order.index')} className={redButton}>
                            <i className="fas fa-utensils" aria-hidden="true" />
                            Lihat Menu
                        </Link>
                        {settings.hero_video && (
                            <button
                                type="button"
                                onClick={() => setVideo(true)}
                                className="inline-flex items-center gap-3 rounded-full font-semibold text-cafe-primary transition hover:text-cafe-secondary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-secondary dark:text-cafe-dark-text dark:hover:text-cafe-secondary-light"
                            >
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-cafe-secondary-dark shadow-sm dark:bg-cafe-dark-raised dark:text-cafe-secondary-light">
                                    <i className="fas fa-play" aria-hidden="true" />
                                </span>
                                Tonton video
                            </button>
                        )}
                    </div>

                    <div className="mt-10 flex flex-wrap gap-x-8 gap-y-5 border-t border-cafe-border pt-6 dark:border-cafe-dark-border">
                        {highlights.map(({ value, label }, index) => (
                            <div key={index}>
                                <strong className="block font-['Playfair_Display',serif] text-2xl font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {value}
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
                        src={`/website-resource/${settings.hero_image}`}
                        alt="Suasana kafe"
                        className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-[0_24px_60px_rgba(77,48,4,0.18)]"
                    />
                    <figcaption className="mt-4 flex items-center justify-end px-3 text-xs text-[#786a5d] dark:text-cafe-dark-muted">
                        <span>Osaka, Japan</span>
                    </figcaption>
                </figure>
            </div>

            <Modal open={video} onClose={() => setVideo(false)} title="Video">
                <div className="aspect-video">
                    <iframe
                        className="h-full w-full"
                        src={
                            video
                                ? `https://www.youtube-nocookie.com/embed/${settings.hero_video}?autoplay=1`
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
