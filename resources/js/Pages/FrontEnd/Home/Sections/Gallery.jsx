import { useState } from 'react';
import { container, Heading, image, Modal, section } from './Shared';

const gallery = [
    ['Burger', 'Foto ilustrasi dari template, bukan foto menu Djakarta Cafe.'],
    ['Pizza', 'Foto ilustrasi dari template, bukan foto menu Djakarta Cafe.'],
    ['Ayam goreng', 'Foto ilustrasi dari template, bukan foto menu Djakarta Cafe.'],
    ['Hidangan penutup', 'Foto ilustrasi dari template, bukan foto menu Djakarta Cafe.'],
    ['Wrap', 'Foto ilustrasi dari template, bukan foto menu Djakarta Cafe.'],
];

export default function Gallery() {
    const [index, setIndex] = useState(null);
    return (
        <section id="gallery" className={`${section} bg-cafe-surface dark:bg-cafe-dark-surface`}>
            <div className={container}>
                <Heading
                    eyebrow="Galeri"
                    description="Foto berikut masih berupa ilustrasi bawaan template dan belum merupakan foto Djakarta Cafe."
                >
                    Cerita dalam gambar
                </Heading>
                <div className="grid auto-rows-[180px] grid-cols-2 gap-[13px] md:grid-cols-3 md:grid-rows-[repeat(2,215px)]">
                    {gallery.map(([title], i) => (
                        <button
                            type="button"
                            key={title}
                            onClick={() => setIndex(i)}
                            className={`group relative overflow-hidden rounded-[14px] ${i === 0 ? 'row-span-2' : ''}`}
                        >
                            <img
                                src={image(`portfolio/work${i + 1}.jpg`)}
                                alt={title}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.08]"
                            />
                            <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-transparent to-transparent p-[18px] text-left text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                                <i className="fas fa-expand-alt mr-2 text-cafe-tan" />
                                {title}
                            </span>
                        </button>
                    ))}
                </div>
                <Modal
                    open={index !== null}
                    onClose={() => setIndex(null)}
                    title={index === null ? 'Gallery' : gallery[index][0]}
                    variant="gallery"
                >
                    {index !== null && (
                        <div className="text-center">
                            <img
                                src={image(`portfolio/work${index + 1}.jpg`)}
                                alt={gallery[index][0]}
                                className="max-h-[64vh] w-full rounded-[14px] object-contain"
                            />
                            <h3 className="mt-[18px] font-['Playfair_Display',serif] text-xl">
                                {gallery[index][0]}
                            </h3>
                            <p className="mt-1 text-[0.88rem] text-white/60">{gallery[index][1]}</p>
                            <div className="mt-[14px] flex justify-center gap-[11px]">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setIndex((index + gallery.length - 1) % gallery.length)
                                    }
                                    className="rounded-full border border-white/20 bg-white/10 px-5 py-[7px] text-[0.83rem] hover:bg-cafe-secondary"
                                >
                                    ← Sebelumnya
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIndex((index + 1) % gallery.length)}
                                    className="rounded-full border border-white/20 bg-white/10 px-5 py-[7px] text-[0.83rem] hover:bg-cafe-secondary"
                                >
                                    Berikutnya →
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </section>
    );
}
