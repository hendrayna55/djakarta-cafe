import { useEffect, useState } from 'react';
import { container, Heading, image, section } from './Shared';

const reviews = [
    [
        'Monica Wilber',
        'Contoh pelanggan',
        'Contoh ulasan tentang suasana dan waktu bersantai di kafe.',
    ],
    [
        'Cameron Fox',
        'Contoh pengunjung',
        'Contoh ulasan tentang pengalaman menikmati hidangan bersama teman.',
    ],
    [
        'Priya Sharma',
        'Contoh pengunjung',
        'Contoh ulasan tentang pilihan menu dan kunjungan ke kafe.',
    ],
    [
        'David Park',
        'Contoh pelanggan',
        'Contoh ulasan tentang kebersamaan saat berkunjung bersama keluarga.',
    ],
];
export default function Testimonial() {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const timer = window.setInterval(
            () => setActive((index) => (index + 1) % reviews.length),
            4000,
        );
        return () => window.clearInterval(timer);
    }, []);
    return (
        <section id="testimonials" className={`${section} bg-white dark:bg-cafe-dark`}>
            <div className={container}>
                <Heading
                    eyebrow="Cerita pengunjung"
                    description="Ulasan berikut adalah contoh bawaan template, bukan ulasan pelanggan Djakarta Cafe."
                >
                    Kesan di meja makan
                </Heading>
                <div className="grid items-start gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
                    {[0, 1, 2].map((offset) => {
                        const i = (active + offset) % reviews.length;
                        const [name, role, text] = reviews[i];
                        return (
                            <article
                                key={name}
                                className={`relative rounded-[18px] bg-cafe-surface-soft p-7 transition hover:-translate-y-1 hover:shadow-lg dark:bg-cafe-dark-card ${offset === 1 ? 'hidden sm:block' : offset === 2 ? 'hidden lg:block' : ''}`}
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute right-[22px] top-[18px] font-['Playfair_Display',serif] text-[4.5rem] leading-none text-cafe-secondary-dark/[0.07]"
                                >
                                    ”
                                </div>
                                <div
                                    className="mb-3 text-[0.83rem] text-cafe-earth dark:text-cafe-tan"
                                    aria-label="5 out of 5 stars"
                                >
                                    ★★★★★
                                </div>
                                <p className="mb-[18px] text-[0.88rem] leading-[1.8] text-[#666] dark:text-cafe-dark-muted">
                                    {text}
                                </p>
                                <div className="flex items-center gap-[11px]">
                                    <img
                                        src={image(`testimonial/${i + 1}.jpg`)}
                                        alt=""
                                        className="h-[46px] w-[46px] rounded-full border-[3px] border-cafe-secondary object-cover"
                                    />
                                    <div>
                                        <h3 className="text-[0.88rem] font-bold text-cafe-primary dark:text-cafe-dark-text">
                                            {name}
                                        </h3>
                                        <p className="text-[0.73rem] text-[#aaa] dark:text-cafe-dark-muted">
                                            {role}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
                <div className="mt-8 flex justify-center gap-2">
                    {reviews.map(([name], i) => (
                        <button
                            key={name}
                            type="button"
                            aria-label={`Show review ${i + 1}`}
                            aria-pressed={i === active}
                            onClick={() => setActive(i)}
                            className={`h-2 w-2 rounded-full ${i === active ? 'bg-cafe-secondary' : 'bg-cafe-border dark:bg-cafe-dark-border'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
