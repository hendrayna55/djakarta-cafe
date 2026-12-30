import { useState } from 'react';
import { container, field, Heading, redButton, section } from './Shared';

export default function Contact() {
    const [unavailable, setUnavailable] = useState(false);
    return (
        <section id="contact-section" className={section}>
            <div className={container}>
                <Heading
                    eyebrow="Get In Touch"
                    description="Have a question, feedback, or want to plan a special event? We'd love to hear from you."
                >
                    Contact <span className="text-[#e8281a] dark:text-[#ff887b]">Us</span>
                </Heading>
                <div className="grid gap-6 lg:grid-cols-3">
                    <aside className="h-full rounded-[18px] bg-[#1a1a1a] p-[38px] text-white">
                        <h3 className="font-['Playfair_Display',serif] text-2xl">Let's Talk</h3>
                        <p className="mt-[7px] text-[0.88rem] text-white/60">
                            We typically respond within 2 hours during business hours.
                        </p>
                        <div className="mt-[26px] space-y-5">
                            {[
                                [
                                    'fa-map-marker-alt',
                                    'Address',
                                    '42 Flavor Street, Manhattan, New York, NY 10001',
                                ],
                                ['fa-phone-alt', 'Phone', '+1 (800) 123-4567'],
                                ['fa-envelope', 'Email', 'hello@sarabfood.com'],
                                ['fa-clock', 'Working Hours', 'Wed - Sun: 9 AM - 11 PM'],
                            ].map(([icon, label, value]) => (
                                <div key={label} className="flex items-start gap-[13px]">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] bg-[#e8281a]/[0.18] text-[#e8281a]">
                                        <i className={`fas ${icon}`} />
                                    </span>
                                    <div>
                                        <strong className="block text-[0.73rem] uppercase tracking-wider text-[#aaa]">
                                            {label}
                                        </strong>
                                        <span className="block text-[0.87rem]">{value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-5 flex gap-2">
                            {['facebook-f', 'instagram', 'twitter', 'youtube'].map((social) => (
                                <a
                                    key={social}
                                    href="#"
                                    aria-label={social}
                                    className="flex h-[35px] w-[35px] items-center justify-center rounded-lg bg-white/[0.09] text-[#bbb] hover:bg-[#e8281a] hover:text-white"
                                >
                                    <i className={`fab fa-${social}`} />
                                </a>
                            ))}
                        </div>
                    </aside>
                    <form
                        className="grid gap-4 rounded-[18px] bg-white p-8 shadow-[0_6px_30px_rgba(0,0,0,0.08)] dark:bg-[#292d31] sm:grid-cols-2 lg:col-span-2"
                        onSubmit={(event) => {
                            event.preventDefault();
                            setUnavailable(true);
                        }}
                    >
                        <label className="text-[0.83rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                            Your Name *
                            <input className={field} name="name" required placeholder="John Doe" />
                        </label>
                        <label className="text-[0.83rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                            Email Address *
                            <input
                                className={field}
                                type="email"
                                name="email"
                                required
                                placeholder="you@email.com"
                            />
                        </label>
                        <label className="text-[0.83rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                            Phone Number
                            <input
                                className={field}
                                type="tel"
                                name="phone"
                                placeholder="+1 (800) 000-0000"
                            />
                        </label>
                        <label className="text-[0.83rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]">
                            Subject *
                            <select className={field} name="subject">
                                {[
                                    'General Inquiry',
                                    'Catering & Events',
                                    'Feedback',
                                    'Partnership',
                                    'Media & Press',
                                ].map((value) => (
                                    <option key={value}>{value}</option>
                                ))}
                            </select>
                        </label>
                        <label className="text-[0.83rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee] sm:col-span-2">
                            Message *
                            <textarea
                                className={field}
                                name="message"
                                rows={5}
                                required
                                placeholder="Write your message here..."
                            />
                        </label>
                        <div className="sm:col-span-2">
                            <button type="submit" className={redButton}>
                                <i className="fas fa-paper-plane" />
                                Send Message
                            </button>
                            <p
                                className="mt-4 text-sm text-gray-500 dark:text-[#c0c5ca]"
                                role={unavailable ? 'alert' : undefined}
                            >
                                Online messages are not connected yet. Please email{' '}
                                <a
                                    className="font-bold text-[#e8281a] dark:text-[#ff887b]"
                                    href="mailto:hello@sarabfood.com"
                                >
                                    hello@sarabfood.com
                                </a>
                                .
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
