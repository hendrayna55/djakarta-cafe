import { container, Heading, section } from './Shared';

const events = [
    [
        '2012',
        'Evolution of Restaurants',
        'Sarab opens its first 20-seat diner on Flavor Street. Within 3 months, lines stretch around the block every evening as word of our food spreads.',
    ],
    [
        '2015',
        'Fine Dining & The Concept',
        'Expanding the vision - we introduced our signature tasting menu and hired our first Michelin-trained chef, elevating our craft to remarkable new heights.',
    ],
    [
        '2019',
        'Modern Fast Food Origins',
        'Launched our signature fast-food line, merging gourmet quality with speed and convenience. Within 6 months we won 3 prestigious culinary awards nationally.',
    ],
    [
        '2026',
        'National Expansion',
        'Now operating in 8 cities across the US with an online delivery platform handling 10,000+ orders weekly - and growing every single day.',
    ],
];
export default function History() {
    return (
        <section id="history" className={`${section} bg-[#fff8f0] dark:bg-[#202328]`}>
            <div className={container}>
                <Heading
                    eyebrow="Our Journey"
                    description="From humble beginnings to the city's most beloved restaurant - every chapter written with passion."
                >
                    A History of{' '}
                    <span className="text-[#e8281a] dark:text-[#ff887b]">Restaurant</span>
                </Heading>
                <div className="relative py-[18px] before:absolute before:bottom-0 before:left-4 before:top-0 before:w-0.5 before:bg-gradient-to-b before:from-[#e8281a] before:to-[#f6a623] md:before:left-1/2">
                    {events.map(([year, title, description], index) => (
                        <article
                            key={year}
                            className="relative mb-[50px] grid grid-cols-[32px_1fr] md:grid-cols-[1fr_36px_1fr]"
                        >
                            <div
                                className={`col-start-2 pl-[18px] md:row-start-1 ${index % 2 === 0 ? 'md:col-start-1 md:pr-8 md:pl-0 md:text-right' : 'md:col-start-3 md:pl-8'}`}
                            >
                                <span className="font-['Dancing_Script',cursive] text-[1.15rem] text-[#e8281a] dark:text-[#ff887b]">
                                    {year}
                                </span>
                                <h3 className="mb-[7px] font-['Playfair_Display',serif] text-[1.05rem] font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                    {title}
                                </h3>
                                <p className="text-[0.83rem] leading-[1.7] text-[#888] dark:text-[#c0c5ca]">
                                    {description}
                                </p>
                            </div>
                            <span className="absolute left-[8px] top-[5px] h-[18px] w-[18px] rounded-full border-4 border-white bg-[#e8281a] shadow-[0_0_0_3px_rgba(232,40,26,0.3)] dark:border-[#202328] md:left-1/2 md:-translate-x-1/2" />
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
