import { useState } from 'react';
import { container, Heading, image, Modal, section } from './Shared';

const gallery = [
    [
        'Gourmet Burgers',
        'Our award-winning smash burgers, hand-crafted with 100% premium beef, aged cheddar and house-made sauces.',
    ],
    [
        'Wood-Fired Pizza',
        'Authentic Neapolitan-style pizzas fired in our wood-burning stone oven for the perfect char.',
    ],
    [
        'Crispy Fried Chicken',
        'Double-brined, hand-battered chicken fried to golden perfection using our 15-spice secret blend.',
    ],
    [
        'Sweet Desserts',
        'Handcrafted desserts - from molten lava cakes to artisan ice cream sundaes and seasonal pastries.',
    ],
    [
        'Fresh Wraps & Rolls',
        'Loaded fresh wraps packed with grilled proteins, crunchy vegetables and our house-made sauces.',
    ],
];

export default function Gallery() {
    const [index, setIndex] = useState(null);
    return (
        <section id="gallery" className={`${section} bg-[#f9f5f0] dark:bg-[#202328]`}>
            <div className={container}>
                <Heading eyebrow="Food Showcase">
                    Let's See Our{' '}
                    <span className="text-[#e8281a] dark:text-[#ff887b]">Fast Food</span>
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
                                <i className="fas fa-expand-alt mr-2 text-[#f6a623]" />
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
                                    className="rounded-full border border-white/20 bg-white/10 px-5 py-[7px] text-[0.83rem] hover:bg-[#e8281a]"
                                >
                                    ← Prev
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIndex((index + 1) % gallery.length)}
                                    className="rounded-full border border-white/20 bg-white/10 px-5 py-[7px] text-[0.83rem] hover:bg-[#e8281a]"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </section>
    );
}
