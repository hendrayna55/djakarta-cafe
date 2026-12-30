import { useEffect, useState } from 'react';
import { container, Heading, image, section } from './Shared';

const reviews = [
    [
        'Monica Wilber',
        'Regular Customer',
        "Honestly the best burgers I've ever had. The smash burger is incredible - perfectly crispy edges, juicy inside, and those pickles! We come every Friday now.",
    ],
    [
        'Cameron Fox',
        'Food Blogger',
        'Ordered delivery and the food arrived hot and fresh in 22 minutes. Portions are generous. Sarab has become my go-to comfort food spot without question.',
    ],
    [
        'Priya Sharma',
        'Food Enthusiast',
        "The truffle pasta blew my mind. I didn't expect that quality from a fast food place. Great ambiance, super friendly staff. Highly recommended!",
    ],
    [
        'David Park',
        'Corporate Client',
        'Catered our office party of 50 people and everything was flawless. Fresh, delicious, on time and well presented. Nashville chicken was the absolute star!',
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
        <section id="testimonials" className={`${section} bg-white dark:bg-[#17191c]`}>
            <div className={container}>
                <Heading eyebrow="What People Say">
                    Our Customers{' '}
                    <span className="text-[#e8281a] dark:text-[#ff887b]">Feedback</span>
                </Heading>
                <div className="grid items-start gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
                    {[0, 1, 2].map((offset) => {
                        const i = (active + offset) % reviews.length;
                        const [name, role, text] = reviews[i];
                        return (
                            <article
                                key={name}
                                className={`relative rounded-[18px] bg-[#fff8f0] p-7 transition hover:-translate-y-1 hover:shadow-lg dark:bg-[#292d31] ${offset === 1 ? 'hidden sm:block' : offset === 2 ? 'hidden lg:block' : ''}`}
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute right-[22px] top-[18px] font-['Playfair_Display',serif] text-[4.5rem] leading-none text-[#e8281a]/[0.07]"
                                >
                                    ”
                                </div>
                                <div
                                    className="mb-3 text-[0.83rem] text-[#f6a623]"
                                    aria-label="5 out of 5 stars"
                                >
                                    ★★★★★
                                </div>
                                <p className="mb-[18px] text-[0.88rem] leading-[1.8] text-[#666] dark:text-[#c0c5ca]">
                                    {text}
                                </p>
                                <div className="flex items-center gap-[11px]">
                                    <img
                                        src={image(`testimonial/${i + 1}.jpg`)}
                                        alt=""
                                        className="h-[46px] w-[46px] rounded-full border-[3px] border-[#e8281a] object-cover"
                                    />
                                    <div>
                                        <h3 className="text-[0.88rem] font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                            {name}
                                        </h3>
                                        <p className="text-[0.73rem] text-[#aaa] dark:text-[#c0c5ca]">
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
                            className={`h-2 w-2 rounded-full ${i === active ? 'bg-[#007aff]' : 'bg-[#ccc]'}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
