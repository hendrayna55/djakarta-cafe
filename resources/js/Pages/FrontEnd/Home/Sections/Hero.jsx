import { useState } from 'react';
import { container, image, Modal, redButton } from './Shared';

export default function Hero() {
    const [video, setVideo] = useState(false);
    return (
        <section
            id="hero"
            className="relative flex min-h-[92vh] scroll-mt-24 items-center overflow-hidden bg-[#fff8f0] py-[88px] dark:bg-[#202328]"
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-['Playfair_Display',serif] text-[22vw] font-black text-black/[0.04] dark:text-white/[0.04]"
            >
                FOOD
            </div>
            <div
                className={`${container} relative grid min-h-[88vh] items-center gap-12 lg:grid-cols-2`}
            >
                <div>
                    <p className="mb-[22px] inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[0.76rem] font-semibold text-[#1a1a1a] shadow-[0_4px_20px_rgba(0,0,0,0.1)] dark:bg-[#353a40] dark:text-[#f5f2ee]">
                        <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-gradient-to-br from-[#e8281a] to-[#f6a623] text-white">
                            <i className="fas fa-star" />
                        </span>
                        #1 Rated Fast Food Restaurant in New York
                    </p>
                    <h1 className="font-['Playfair_Display',serif] text-[clamp(2.7rem,6vw,4.8rem)] font-black leading-[1.1] text-[#1a1a1a] dark:text-[#f5f2ee]">
                        Delicious{' '}
                        <span className="text-[#e8281a] dark:text-[#ff887b]">Fast Food</span>
                        <br />
                        for Every Moment
                    </h1>
                    <p className="mb-[30px] mt-[18px] max-w-[470px] leading-[1.8] text-[#666] dark:text-[#c0c5ca]">
                        Experience bold flavors crafted from premium ingredients. From crispy
                        burgers to gourmet pizzas - every bite is an adventure worth savoring.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        <a href="#menu" className={redButton}>
                            <i className="fas fa-utensils" />
                            Explore Menu
                        </a>
                        <button
                            type="button"
                            onClick={() => setVideo(true)}
                            className="font-bold text-[#1d2430] dark:text-[#f5f2ee]"
                        >
                            <span className="mr-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#e8281a] shadow">
                                <i className="fas fa-play" />
                            </span>
                            Watch Our Story
                        </button>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-5">
                        {[
                            ['850', '+', 'Happy Customers'],
                            ['120', '+', 'Menu Items'],
                            ['15', '+', 'Expert Chefs'],
                            ['12', 'yr', 'Experience'],
                        ].map(([value, suffix, label], index) => (
                            <div key={label} className="flex items-center gap-5">
                                {index > 0 && <span className="h-[38px] w-px bg-[#ddd]" />}
                                <div>
                                    <strong className="block font-['Playfair_Display',serif] text-[1.9rem] font-black leading-none text-[#1a1a1a] dark:text-[#f5f2ee]">
                                        {value}
                                        <span className="text-[#e8281a] dark:text-[#ff887b]">
                                            {suffix}
                                        </span>
                                    </strong>
                                    <span className="text-[0.7rem] uppercase tracking-wider text-[#aaa] dark:text-[#c0c5ca]">
                                        {label}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="relative mx-auto w-full max-w-[480px]">
                    <div className="flex aspect-square items-center justify-center rounded-full bg-[radial-gradient(circle_at_40%_40%,#fff8f0,#ffe5c8)] shadow-[0_28px_76px_rgba(232,40,26,0.14)] dark:bg-[radial-gradient(circle_at_40%_40%,#45413d,#302d2b)]">
                        <img
                            className="h-[90%] w-[90%] rounded-full object-cover"
                            src={image('banner-img.jpg')}
                            alt="Burger"
                        />
                    </div>
                    {[
                        [
                            'fa-fire',
                            'Hot Deal',
                            '30% off today',
                            'left-0 top-14',
                            'bg-[#e8281a]/10 text-[#e8281a] dark:text-[#ff887b]',
                        ],
                        [
                            'fa-star',
                            '4.9/5',
                            '2k+ reviews',
                            'bottom-[75px] right-0',
                            'bg-[#f6a623]/15 text-[#f6a623]',
                        ],
                        [
                            'fa-clock',
                            '20 min',
                            'Fast delivery',
                            'right-0 top-[38%]',
                            'bg-[#2d6a4f]/10 text-[#2d6a4f] dark:bg-[#2d6a4f]/30 dark:text-[#a5d6bc]',
                        ],
                    ].map(([icon, title, caption, position, color]) => (
                        <div
                            key={title}
                            className={`absolute flex items-center gap-[9px] rounded-[11px] bg-white px-[15px] py-2.5 shadow-[0_8px_40px_rgba(0,0,0,0.1)] dark:bg-[#353a40] ${position}`}
                        >
                            <span
                                className={`flex h-[34px] w-[34px] items-center justify-center rounded-lg ${color}`}
                            >
                                <i className={`fas ${icon}`} />
                            </span>
                            <span>
                                <strong className="block text-[0.92rem] leading-none text-[#1a1a1a] dark:text-[#f5f2ee]">
                                    {title}
                                </strong>
                                <small className="text-[0.66rem] text-[#999] dark:text-[#c0c5ca]">
                                    {caption}
                                </small>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            <Modal open={video} onClose={() => setVideo(false)} title="Our story">
                <div className="aspect-video">
                    <iframe
                        className="h-full w-full"
                        src={
                            video
                                ? 'https://www.youtube-nocookie.com/embed/RXv_uIN6e-Y?autoplay=1'
                                : undefined
                        }
                        title="Our story"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                    />
                </div>
            </Modal>
        </section>
    );
}
