import { container, Heading, image, section } from './Shared';

const chefs = [
    ['Alice Mortal', 'Head Chef', 12],
    ['Michael Corn', 'Grill Master', 8],
    ['Faz Chowdel', 'Pastry Chef', 10],
    ['William Latnum', 'Pizza Artisan', 9],
];
export default function Crew() {
    return (
        <section id="chefs" className={`${section} bg-white dark:bg-[#17191c]`}>
            <div className={container}>
                <Heading eyebrow="The Culinary Team">
                    Meet Our Expert{' '}
                    <span className="text-[#e8281a] dark:text-[#ff887b]">Chefs</span>
                </Heading>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {chefs.map(([name, role, years], i) => (
                        <article
                            key={name}
                            className="group overflow-hidden rounded-[18px] bg-white text-center shadow-[0_4px_18px_rgba(0,0,0,0.07)] transition hover:-translate-y-2 hover:shadow-xl dark:bg-[#292d31]"
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={image(`chefs/${i + 1}.jpg`)}
                                    alt={name}
                                    className="h-[268px] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 bg-gradient-to-t from-black/70 to-transparent py-2.5 transition group-hover:translate-y-0 group-focus-within:translate-y-0">
                                    {['instagram', 'facebook-f', 'twitter'].map((social) => (
                                        <a
                                            key={social}
                                            href="#"
                                            aria-label={`${name} ${social}`}
                                            className="flex h-[33px] w-[33px] items-center justify-center rounded-full bg-white/20 text-xs text-white hover:bg-[#e8281a]"
                                        >
                                            <i className={`fab fa-${social}`} />
                                        </a>
                                    ))}
                                </div>
                            </div>
                            <div className="p-[18px]">
                                <h3 className="text-[1.05rem] font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                    {name}
                                </h3>
                                <p className="mt-0.5 text-[0.78rem] font-semibold uppercase tracking-wider text-[#e8281a] dark:text-[#ff887b]">
                                    {role}
                                </p>
                                <p className="mt-[5px] text-[0.76rem] text-[#bbb] dark:text-[#c0c5ca]">
                                    {years} years experience
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
