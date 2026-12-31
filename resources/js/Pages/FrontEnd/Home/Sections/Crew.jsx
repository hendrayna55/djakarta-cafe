import { container, Heading, image, section } from './Shared';

const chefs = [
    ['Alice Mortal', 'Head Chef', 12],
    ['Michael Corn', 'Grill Master', 8],
    ['Faz Chowdel', 'Pastry Chef', 10],
    ['William Latnum', 'Pizza Artisan', 9],
];
export default function Crew() {
    return (
        <section id="chefs" className={`${section} bg-white dark:bg-cafe-dark`}>
            <div className={container}>
                <Heading
                    eyebrow="Tim kami"
                    description="Nama, foto, dan pengalaman berikut masih merupakan contoh dari template, bukan data tim Djakarta Cafe."
                >
                    Di balik sajian
                </Heading>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {chefs.map(([name, role, years], i) => (
                        <article
                            key={name}
                            className="group overflow-hidden rounded-[18px] bg-white text-center shadow-[0_4px_18px_rgba(77,48,4,0.08)] transition hover:-translate-y-2 hover:shadow-xl dark:bg-cafe-dark-card"
                        >
                            <div className="relative overflow-hidden">
                                <img
                                    src={image(`chefs/${i + 1}.jpg`)}
                                    alt={name}
                                    className="h-[268px] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-[18px]">
                                <h3 className="text-[1.05rem] font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {name}
                                </h3>
                                <p className="mt-0.5 text-[0.78rem] font-semibold uppercase tracking-wider text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                    {role}
                                </p>
                                <p className="mt-[5px] text-[0.76rem] text-[#bbb] dark:text-cafe-dark-muted">
                                    {years} tahun pengalaman · data contoh
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
