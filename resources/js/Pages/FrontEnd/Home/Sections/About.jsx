import { container, image, redButton, section } from './Shared';

export default function About() {
    return (
        <section id="about" className={`${section} bg-white dark:bg-[#17191c]`}>
            <div className={`${container} grid items-center gap-12 lg:grid-cols-12`}>
                <div className="relative mx-4 mb-7 lg:col-span-5 lg:mx-0">
                    <img
                        className="h-[440px] w-full rounded-[18px] object-cover shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
                        src={image('about1.jpg')}
                        alt="Restaurant"
                    />
                    <img
                        className="absolute -bottom-[26px] -right-4 h-[170px] w-[170px] rounded-[14px] border-[5px] border-white object-cover shadow-xl dark:border-[#17191c]"
                        src={image('about2.jpg')}
                        alt=""
                    />
                    <span className="absolute -left-4 top-7 rounded-[14px] bg-[#e8281a] px-[22px] py-[18px] text-center text-white shadow-[0_10px_28px_rgba(232,40,26,0.4)]">
                        <strong className="block font-['Playfair_Display',serif] text-[2.3rem] font-black leading-none">
                            12+
                        </strong>
                        <small className="text-[0.7rem]">
                            Years of
                            <br />
                            Excellence
                        </small>
                    </span>
                </div>
                <div className="lg:col-span-7">
                    <span className="mb-1 block font-['Dancing_Script',cursive] text-[1.35rem] text-[#e8281a] dark:text-[#ff887b]">
                        Our Story
                    </span>
                    <h2 className="mb-3 font-['Playfair_Display',serif] text-[clamp(1.9rem,4vw,2.7rem)] font-black leading-[1.2] text-[#1a1a1a] dark:text-[#f5f2ee]">
                        We Invite You to Visit
                        <br />
                        Our{' '}
                        <span className="text-[#e8281a] dark:text-[#ff887b]">Food Restaurant</span>
                    </h2>
                    <div className="mb-3 h-1 w-[58px] rounded bg-gradient-to-r from-[#e8281a] to-[#f6a623]" />
                    <p className="text-[0.93rem] leading-[1.8] text-[#777] dark:text-[#c0c5ca]">
                        Founded in 2012, Sarab began as a small corner joint with a big dream - to
                        serve food that brings people together. Today we're proud to serve thousands
                        of happy customers every week with the same passion that started it all.
                    </p>
                    <div className="my-6 space-y-[18px]">
                        {[
                            [
                                'fa-leaf',
                                '100% Fresh Ingredients',
                                'We source locally and sustainably. Every ingredient is hand-picked daily for maximum freshness.',
                                'bg-[#e8281a]/10 text-[#e8281a]',
                            ],
                            [
                                'fa-award',
                                'Award-Winning Recipes',
                                'Our signature recipes have won national culinary awards 5 years in a row.',
                                'bg-[#f6a623]/10 text-[#f6a623]',
                            ],
                            [
                                'fa-shipping-fast',
                                'Lightning-Fast Delivery',
                                'Order online and get hot, fresh food at your door in under 25 minutes, guaranteed.',
                                'bg-[#2d6a4f]/10 text-[#2d6a4f] dark:bg-[#2d6a4f]/30 dark:text-[#a5d6bc]',
                            ],
                        ].map(([icon, title, description, colors]) => (
                            <div key={title} className="flex gap-[13px]">
                                <span
                                    className={`flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[11px] text-lg ${colors}`}
                                >
                                    <i className={`fas ${icon}`} />
                                </span>
                                <div>
                                    <h3 className="text-[0.9rem] font-bold text-[#1a1a1a] dark:text-[#f5f2ee]">
                                        {title}
                                    </h3>
                                    <p className="mt-0.5 text-[0.8rem] leading-[1.6] text-[#888] dark:text-[#c0c5ca]">
                                        {description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <a href="#menu" className={redButton}>
                        <i className="fas fa-book-open" />
                        View Full Menu
                    </a>
                </div>
            </div>
        </section>
    );
}
