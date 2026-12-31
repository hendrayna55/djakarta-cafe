import { container, Heading, section } from './Shared';

const events = [
    [
        '01',
        'Rasa Indonesia',
        'Sebuah ruang untuk menikmati suasana Indonesia, meski sedang jauh dari rumah.',
    ],
    ['02', 'Di tengah Osaka', 'Singgah sejenak di Djakarta Cafe, di tengah keseharian kota Osaka.'],
    [
        '03',
        'Bersama di meja makan',
        'Waktu makan terasa lebih hangat ketika dinikmati bersama orang terdekat.',
    ],
    [
        '04',
        'Selamat datang',
        'Temukan waktu untuk bersantai, berbincang, dan menikmati kebersamaan.',
    ],
];
export default function History() {
    return (
        <section
            id="history"
            className={`${section} bg-cafe-surface-soft dark:bg-cafe-dark-surface`}
        >
            <div className={container}>
                <Heading
                    eyebrow="Dari Indonesia ke Osaka"
                    description="Tentang suasana yang ingin kami hadirkan untuk setiap kunjungan."
                >
                    Cerita di meja makan
                </Heading>
                <div className="relative py-[18px] before:absolute before:bottom-0 before:left-4 before:top-0 before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-cafe-secondary before:to-cafe-earth md:before:left-1/2">
                    {events.map(([number, title, description], index) => (
                        <article
                            key={number}
                            className="relative mb-8 grid grid-cols-[32px_1fr] md:grid-cols-[1fr_36px_1fr]"
                        >
                            <div
                                className={`col-start-2 ml-[18px] rounded-[18px] bg-white p-5 shadow-[0_4px_18px_rgba(77,48,4,0.07)] dark:bg-cafe-dark-card md:row-start-1 ${index % 2 === 0 ? 'md:col-start-1 md:ml-0 md:mr-5 md:text-right' : 'md:col-start-3 md:ml-5'}`}
                            >
                                <span className="font-['Dancing_Script',cursive] text-[1.15rem] text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                    {number}
                                </span>
                                <h3 className="mb-[7px] font-['Playfair_Display',serif] text-[1.05rem] font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {title}
                                </h3>
                                <p className="text-[0.83rem] leading-[1.7] text-[#66594d] dark:text-cafe-dark-muted">
                                    {description}
                                </p>
                            </div>
                            <span className="absolute left-[8px] top-[22px] h-[18px] w-[18px] rounded-full border-4 border-white bg-cafe-secondary shadow-[0_0_0_3px_rgba(223,34,40,0.2)] dark:border-cafe-dark-surface md:left-1/2 md:-translate-x-1/2" />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
