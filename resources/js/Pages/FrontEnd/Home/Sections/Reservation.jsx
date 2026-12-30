import { useState } from 'react';
import { container, field, Heading, redButton, section } from './Shared';

const contactDetails = [
    { icon: 'fa-clock', label: 'Opening Hours', value: 'Wed - Sun, 9 AM - 11 PM' },
    { icon: 'fa-phone-alt', label: 'Call for Booking', value: '+1 (800) 123-4567' },
    { icon: 'fa-users', label: 'Group Dining', value: 'Special menus for 10+ guests' },
    { icon: 'fa-map-marker-alt', label: 'Location', value: '42 Flavor Street, NY' },
];

const guestOptions = [
    '1 Person',
    '2 People',
    '3 - 4 People',
    '5 - 6 People',
    '7 - 10 People',
    '10+ People',
];

const timeOptions = [
    '09:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '01:00 PM',
    '02:00 PM',
    '06:00 PM',
    '07:00 PM',
    '08:00 PM',
    '09:00 PM',
    '10:00 PM',
];

const labelClassName = 'text-[0.83rem] font-semibold text-[#1a1a1a] dark:text-[#f5f2ee]';

export default function Reservation() {
    const [unavailable, setUnavailable] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        setUnavailable(true);
    }

    return (
        <section id="reservation" className={`${section} bg-[#f9f5f0] dark:bg-[#202328]`}>
            <div className={container}>
                <Heading
                    eyebrow="Book a Table"
                    description="Reserve your table for a memorable dining experience. We recommend booking 24 hours in advance for weekend evenings."
                >
                    Make a <span className="text-[#e8281a] dark:text-[#ff887b]">Reservation</span>
                </Heading>
                <div className="grid items-start gap-6 lg:grid-cols-3">
                    <aside className="rounded-[18px] bg-[#1a1a1a] p-9 text-white">
                        <h3 className="font-['Playfair_Display',serif] text-[1.3rem]">
                            Contact Info
                        </h3>
                        <p className="mt-2 text-[0.85rem] text-white/55">
                            We're happy to help you plan the perfect dining experience.
                        </p>
                        <div className="mt-[26px] space-y-4">
                            {contactDetails.map(({ icon, label, value }) => (
                                <div key={label} className="flex items-center gap-4">
                                    <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[11px] bg-[#e8281a]/20 text-lg text-[#e8281a]">
                                        <i className={`fas ${icon}`} />
                                    </span>
                                    <div>
                                        <strong className="block text-[0.78rem] uppercase tracking-[0.8px] text-[#ccc]">
                                            {label}
                                        </strong>
                                        <span className="block text-[0.87rem]">{value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>
                    <form
                        className="grid gap-4 rounded-[18px] bg-white p-8 shadow-[0_6px_30px_rgba(0,0,0,0.08)] dark:bg-[#292d31] sm:grid-cols-2 lg:col-span-2"
                        onSubmit={handleSubmit}
                    >
                        <label className={labelClassName}>
                            Full Name *
                            <input className={field} name="name" required placeholder="John Doe" />
                        </label>
                        <label className={labelClassName}>
                            Phone Number *
                            <input
                                className={field}
                                type="tel"
                                name="phone"
                                required
                                placeholder="+1 (800) 000-0000"
                            />
                        </label>
                        <label className={labelClassName}>
                            Email Address *
                            <input
                                className={field}
                                type="email"
                                name="email"
                                required
                                placeholder="you@email.com"
                            />
                        </label>
                        <label className={labelClassName}>
                            Number of Guests *
                            <select className={field} name="guests">
                                {guestOptions.map((value) => (
                                    <option key={value}>{value}</option>
                                ))}
                            </select>
                        </label>
                        <label className={labelClassName}>
                            Date *
                            <input className={field} type="date" name="date" required />
                        </label>
                        <label className={labelClassName}>
                            Time *
                            <select className={field} name="time">
                                {timeOptions.map((value) => (
                                    <option key={value}>{value}</option>
                                ))}
                            </select>
                        </label>
                        <label className={`${labelClassName} sm:col-span-2`}>
                            Special Requests
                            <textarea
                                className={field}
                                name="requests"
                                rows={3}
                                placeholder="Allergies, dietary needs, special occasions..."
                            />
                        </label>
                        <button type="submit" className={`${redButton} sm:col-span-2`}>
                            <i className="fas fa-calendar-check" />
                            Confirm Reservation
                        </button>
                        <p
                            className="text-sm text-gray-500 dark:text-[#c0c5ca] sm:col-span-2"
                            role={unavailable ? 'alert' : undefined}
                        >
                            Online reservations are not connected yet. Please call{' '}
                            <a
                                className="font-bold text-[#e8281a] dark:text-[#ff887b]"
                                href="tel:+18001234567"
                            >
                                +1 (800) 123-4567
                            </a>{' '}
                            to book.
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}
