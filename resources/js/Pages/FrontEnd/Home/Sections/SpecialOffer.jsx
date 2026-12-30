import { useEffect, useState } from 'react';
import { container, image, redButton, section } from './Shared';

const duration = 8 * 3600 + 45 * 60 + 30;
export default function SpecialOffer() {
    const [seconds, setSeconds] = useState(duration);
    useEffect(() => {
        const timer = window.setInterval(
            () => setSeconds((value) => (value > 0 ? value - 1 : duration)),
            1000,
        );
        return () => window.clearInterval(timer);
    }, []);
    const parts = [
        [Math.floor(seconds / 3600), 'Hours'],
        [Math.floor(seconds / 60) % 60, 'Minutes'],
        [seconds % 60, 'Seconds'],
    ];
    return (
        <section
            id="special"
            className={`${section} relative overflow-hidden bg-gradient-to-br from-[#1a0000] to-[#2d0000] text-white`}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(45deg,white_0,white_1px,transparent_1px,transparent_28px)] opacity-[0.03]"
            />
            <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2`}>
                <div>
                    <span className="inline-block rounded-md bg-[#f6a623] px-[15px] py-1 text-[0.76rem] font-bold uppercase tracking-[2px] text-[#1a1a1a]">
                        <i className="fas fa-bolt mr-1" />
                        Limited Time Offer
                    </span>
                    <h2 className="mt-[14px] font-['Playfair_Display',serif] text-[clamp(2.3rem,5vw,3.8rem)] font-black leading-[1.1]">
                        Get 30% Off
                        <br />
                        Our Signature
                        <br />
                        <span className="text-[#f6a623]">Burger</span> Meal
                    </h2>
                    <p className="my-[18px] text-[0.93rem] leading-[1.8] text-white/60">
                        Don't miss our weekend special - grab our award-winning signature burger
                        combo with loaded fries and a premium shake at an unbeatable price.
                    </p>
                    <div className="my-[26px] flex gap-[14px]">
                        {parts.map(([value, label]) => (
                            <div
                                key={label}
                                className="min-w-[72px] rounded-[11px] border border-white/10 bg-white/[0.07] px-[18px] py-[13px] text-center"
                            >
                                <strong className="block font-['Playfair_Display',serif] text-[2.1rem] font-black leading-none">
                                    {String(value).padStart(2, '0')}
                                </strong>
                                <span className="mt-[3px] block text-[0.63rem] uppercase tracking-wider text-white/50">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                    <a href="#menu" className={redButton}>
                        <i className="fas fa-shopping-cart" />
                        Grab the Deal
                    </a>
                </div>
                <div className="relative mx-auto w-full max-w-[500px] text-center">
                    <div className="absolute inset-0 rounded-full bg-[#f6a623]/20 blur-[70px]" />
                    <div className="absolute left-0 top-[18px] z-10 flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full bg-[#e8281a] shadow-[0_8px_24px_rgba(232,40,26,0.5)]">
                        <del className="text-[0.68rem] opacity-70">$24.99</del>
                        <strong className="text-xl">$17.49</strong>
                    </div>
                    <img
                        className="relative mx-auto w-full max-w-[440px] drop-shadow-[0_28px_56px_rgba(246,166,35,0.28)]"
                        src={image('off-img.jpg')}
                        alt="Special Burger"
                    />
                </div>
            </div>
        </section>
    );
}
