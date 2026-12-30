import { useState } from 'react';
import { container } from './Shared';

export default function NewsLetter() {
    const [unavailable, setUnavailable] = useState(false);
    return (
        <section
            id="newsletter"
            className="relative overflow-hidden bg-gradient-to-br from-[#e8281a] to-[#8b0000] py-20 text-center text-white"
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(255,255,255,0.1)_39%,transparent_40%)] bg-[length:75px_75px]"
            />
            <div className={`${container} relative`}>
                <span className="block font-['Dancing_Script',cursive] text-[1.35rem] text-white/70">
                    Stay Connected
                </span>
                <h2 className="mt-1 font-['Playfair_Display',serif] text-[2.1rem] font-bold">
                    Subscribe &amp; Get Exclusive <span className="text-[#f6a623]">Deals</span>
                </h2>
                <p className="mt-4 text-white/80">
                    Get 15% off your first order plus early access to new menu items
                </p>
                <form
                    className="mx-auto mt-6 flex max-w-[560px] flex-col gap-2.5 min-[541px]:flex-row"
                    onSubmit={(event) => {
                        event.preventDefault();
                        setUnavailable(true);
                    }}
                >
                    <input
                        type="email"
                        required
                        aria-label="Email address"
                        placeholder="Enter your email address..."
                        className="min-w-0 flex-1 rounded-xl border-0 bg-white px-[22px] py-[14px] text-[0.9rem] text-[#333] focus:ring-0 min-[541px]:rounded-full"
                    />
                    <button
                        type="submit"
                        className="rounded-xl bg-[#f6a623] px-[26px] py-[14px] text-[0.9rem] font-bold text-[#1a1a1a] min-[541px]:rounded-full"
                    >
                        <i className="fas fa-paper-plane mr-1" />
                        Subscribe
                    </button>
                </form>
                <p
                    className="mt-[11px] text-[0.76rem] text-white/60"
                    role={unavailable ? 'alert' : undefined}
                >
                    {unavailable ? (
                        'Newsletter subscriptions are not connected yet.'
                    ) : (
                        <>
                            <i className="fas fa-lock mr-1" />
                            No spam, unsubscribe anytime.
                        </>
                    )}
                </p>
            </div>
        </section>
    );
}
