import { useState } from 'react';
import { container, Heading, Modal, section, useContent } from './Shared';

const formatDate = (date, options) =>
    new Date(date).toLocaleDateString('id-ID', { timeZone: 'UTC', ...options });

export default function Blog() {
    const { posts } = useContent();
    const [selected, setSelected] = useState(null);

    if (posts.length === 0) {
        return null;
    }

    return (
        <section id="blog" className={`${section} bg-cafe-surface dark:bg-cafe-dark-surface`}>
            <div className={container}>
                <Heading eyebrow="Kabar dan cerita" description="Berita terbaru dari Djakarta Cafe.">
                    Catatan dari kafe
                </Heading>
                <div className="grid gap-6 md:grid-cols-3">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className="overflow-hidden rounded-[18px] bg-white shadow-[0_4px_18px_rgba(77,48,4,0.08)] transition hover:-translate-y-1 hover:shadow-xl dark:bg-cafe-dark-card"
                        >
                            <div className="relative">
                                {post.image ? (
                                    <img
                                        src={post.image}
                                        alt=""
                                        className="h-[195px] w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-[195px] bg-gradient-to-br from-cafe-primary to-cafe-earth" />
                                )}
                                <span className="absolute left-[14px] top-[14px] rounded-[9px] bg-cafe-secondary px-[11px] py-[5px] text-center font-bold leading-tight text-white">
                                    <span className="block text-lg">
                                        {formatDate(post.published_at, { day: '2-digit' })}
                                    </span>
                                    <span className="text-[0.63rem] uppercase">
                                        {formatDate(post.published_at, { month: 'short' })}
                                    </span>
                                </span>
                            </div>
                            <div className="p-5">
                                <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-cafe-secondary-dark dark:text-cafe-secondary-light">
                                    {post.category}
                                </p>
                                <h3 className="mt-[7px] text-base font-bold text-cafe-primary dark:text-cafe-dark-text">
                                    {post.title}
                                </h3>
                                <p className="my-3 text-[0.76rem] text-[#786a5d] dark:text-cafe-dark-muted">
                                    {post.excerpt}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setSelected(post)}
                                    className="text-[0.8rem] font-semibold text-cafe-secondary-dark dark:text-cafe-secondary-light"
                                >
                                    Baca selengkapnya <i className="fas fa-arrow-right ml-1" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                <Modal
                    open={selected !== null}
                    onClose={() => setSelected(null)}
                    title={selected?.title ?? 'Artikel'}
                    variant="menu"
                >
                    {selected && (
                        <div className="max-h-[80vh] overflow-y-auto p-8">
                            <p className="text-xs text-[#786a5d] dark:text-cafe-dark-muted">
                                {formatDate(selected.published_at, { dateStyle: 'long' })}
                                {selected.author && ` · ${selected.author}`}
                            </p>
                            <h2 className="mt-2 pr-8 font-['Playfair_Display',serif] text-2xl font-bold">
                                {selected.title}
                            </h2>
                            <p className="mt-4 whitespace-pre-line text-sm leading-7">
                                {selected.content || selected.excerpt}
                            </p>
                        </div>
                    )}
                </Modal>
            </div>
        </section>
    );
}
