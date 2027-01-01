import { container, Heading, section, useContent } from './Shared';

export default function Crew() {
    const { team } = useContent();

    if (team.length === 0) {
        return null;
    }

    return (
        <section id="chefs" className={`${section} bg-white dark:bg-cafe-dark`}>
            <div className={container}>
                <Heading eyebrow="Tim kami" description="Orang-orang yang menyiapkan hidangan Anda.">
                    Di balik sajian
                </Heading>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {team.map(({ id, name, role, note, image }) => (
                        <article
                            key={id}
                            className="group overflow-hidden rounded-[18px] bg-white text-center shadow-[0_4px_18px_rgba(77,48,4,0.08)] transition hover:-translate-y-2 hover:shadow-xl dark:bg-cafe-dark-card"
                        >
                            <div className="relative overflow-hidden">
                                {image ? (
                                    <img
                                        src={image}
                                        alt={name}
                                        className="h-[268px] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="flex h-[268px] items-center justify-center bg-cafe-surface text-5xl text-cafe-earth dark:bg-cafe-dark">
                                        <i className="fas fa-user" aria-hidden="true" />
                                    </div>
                                )}
                            </div>
                            <div className="p-[18px]">
                                <h3 className="text-[1.05rem] font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {name}
                                </h3>
                                <p className="mt-0.5 text-[0.78rem] font-semibold uppercase tracking-wider text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                    {role}
                                </p>
                                <p className="mt-[5px] text-[0.76rem] text-[#bbb] dark:text-cafe-dark-muted">
                                    {note}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
