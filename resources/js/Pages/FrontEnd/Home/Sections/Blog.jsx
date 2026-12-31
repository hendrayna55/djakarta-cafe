import { container, Heading, image, section } from './Shared';

const posts = [
    ['14 Mar', 'Cerita', 'Cerita rasa Indonesia', 'James Writer', 24],
    ['28 Feb', 'Suasana', 'Secangkir kopi dan waktu bersantai', 'Sarah Grain', 18],
    ['05 Jan', 'Kabar', 'Kabar dari Djakarta Cafe', 'Chef Marcus', 32],
];
export default function Blog() {
    return (
        <section id="blog" className={`${section} bg-cafe-surface dark:bg-cafe-dark-surface`}>
            <div className={container}>
                <Heading
                    eyebrow="Kabar dan cerita"
                    description="Artikel berikut masih berupa contoh dari template dan belum terhubung ke konten Djakarta Cafe."
                >
                    Catatan dari kafe
                </Heading>
                <div className="grid gap-6 md:grid-cols-3">
                    {posts.map(([date, tag, title, author, comments], i) => (
                        <article
                            key={title}
                            className="overflow-hidden rounded-[18px] bg-white shadow-[0_4px_18px_rgba(77,48,4,0.08)] transition hover:-translate-y-1 hover:shadow-xl dark:bg-cafe-dark-card"
                        >
                            <div className="relative">
                                <img
                                    src={image(`blog/${i + 1}.jpg`)}
                                    alt=""
                                    className="h-[195px] w-full object-cover"
                                />
                                <span className="absolute left-[14px] top-[14px] rounded-[9px] bg-cafe-secondary px-[11px] py-[5px] text-center font-bold leading-tight text-white">
                                    <span className="block text-lg">{date.split(' ')[0]}</span>
                                    <span className="text-[0.63rem] uppercase">
                                        {date.split(' ')[1]}
                                    </span>
                                </span>
                            </div>
                            <div className="p-5">
                                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                    {tag}
                                </p>
                                <h3 className="mt-[7px] text-base font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    <a href="#blog">{title}</a>
                                </h3>
                                <p className="my-3 text-[0.76rem] text-[#bbb] dark:text-cafe-dark-muted">
                                    <i className="fas fa-user mr-1 text-cafe-secondary-dark dark:text-cafe-secondary-light" />
                                    {author}{' '}
                                    <i className="fas fa-comment ml-3 mr-1 text-cafe-secondary-dark dark:text-cafe-secondary-light" />
                                    {comments} Comments
                                </p>
                                <a
                                    href="#blog"
                                    className="text-[0.8rem] font-semibold text-cafe-secondary-dark dark:text-cafe-secondary-light"
                                >
                                    Contoh artikel <i className="fas fa-arrow-right ml-1" />
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
