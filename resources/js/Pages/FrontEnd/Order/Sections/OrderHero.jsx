import { container } from '@/Layouts/FrontEnd/container';

export default function OrderHero({ count }) {
    return (
        <section className="relative overflow-hidden bg-cafe-primary py-14 text-white sm:py-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-cafe-secondary/20 blur-3xl"
            />
            <div className={`${container} relative flex flex-wrap items-end justify-between gap-6`}>
                <div className="max-w-2xl">
                    <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#ffad8b]">
                        Freshly picked for you
                    </span>
                    <h1 className="mt-3 font-['Playfair_Display',serif] text-4xl font-black leading-tight sm:text-5xl">
                        Good food, <span className="text-cafe-secondary-light">your way.</span>
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                        Explore the menu, find your favorites, and build your perfect meal.
                    </p>
                </div>
                <a
                    href="#cart"
                    className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold transition hover:bg-white/20"
                >
                    <i className="fas fa-shopping-basket" aria-hidden="true" />
                    View cart <span className="rounded-full bg-cafe-secondary px-2 py-0.5">{count}</span>
                </a>
            </div>
        </section>
    );
}
