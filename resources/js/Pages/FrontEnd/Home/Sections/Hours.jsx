import { container, Heading, section } from './Shared';

export default function Hours() {
    return (
        <section
            id="hours"
            className={`${section} relative overflow-hidden bg-gradient-to-br from-[#2d6a4f] to-[#1a4a35] text-white`}
        >
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[repeating-linear-gradient(45deg,white_0,white_1px,transparent_1px,transparent_20px)] opacity-[0.05]"
            />
            <div className={`${container} relative`}>
                <Heading eyebrow="Opening Hours" light>
                    We're Open <span className="text-[#f6a623]">For You</span>
                </Heading>
                <div className="grid items-start gap-6 lg:grid-cols-12">
                    <div className="rounded-[18px] border border-white/15 bg-white/[0.08] p-7 lg:col-span-5">
                        {[
                            ['Monday - Tuesday', 'Closed'],
                            ['Wednesday - Thursday', '09:00 AM - 10:00 PM'],
                            ['Friday', '09:00 AM - 11:00 PM'],
                            ['Saturday', '10:00 AM - 11:30 PM'],
                            ['Sunday', '11:00 AM - 09:00 PM'],
                        ].map(([day, hours]) => (
                            <div
                                key={day}
                                className="flex justify-between gap-3 border-b border-white/10 py-[13px] text-[0.9rem] last:border-0"
                            >
                                <span className="font-medium text-white/80">
                                    <i className="fas fa-calendar-day mr-2 text-[#f6a623]" />
                                    {day}
                                </span>
                                <strong
                                    className={`whitespace-nowrap ${hours === 'Closed' ? 'text-[#ff6b6b]' : 'text-white'}`}
                                >
                                    <span
                                        className={`mr-2 inline-block h-[7px] w-[7px] rounded-full ${hours === 'Closed' ? 'bg-[#ff6b6b]' : 'bg-[#4ade80] shadow-[0_0_7px_#4ade80]'}`}
                                    />
                                    {hours}
                                </strong>
                            </div>
                        ))}
                    </div>
                    <div className="rounded-[18px] bg-[#e8281a] p-7 text-center shadow-[0_18px_48px_rgba(232,40,26,0.4)] lg:col-span-3">
                        <i className="fas fa-truck-fast text-3xl text-white/80" />
                        <h3 className="mt-4 font-['Playfair_Display',serif] text-[1.4rem] font-extrabold">
                            Order Online
                        </h3>
                        <p className="mb-[18px] mt-[9px] text-[0.86rem] text-white/80">
                            Get hot food delivered in 25 minutes
                        </p>
                        <a
                            href="#menu"
                            className="inline-block rounded-full bg-white px-7 py-[11px] text-[0.88rem] font-bold text-[#e8281a]"
                        >
                            Order Now →
                        </a>
                    </div>
                    <div className="rounded-[18px] border border-white/15 bg-white/[0.08] p-7 lg:col-span-4">
                        <h3 className="mb-[18px] text-[0.95rem] font-bold">
                            <i className="fas fa-map-marker-alt mr-2 text-[#f6a623]" />
                            Find Us
                        </h3>
                        {[
                            ['fa-location-dot', 'Address', '42 Flavor Street, NY'],
                            ['fa-phone', 'Phone', '+1 (800) 123-4567'],
                            ['fa-envelope', 'Email', 'hello@sarabfood.com'],
                        ].map(([icon, label, value]) => (
                            <div
                                key={label}
                                className="flex justify-between gap-2 border-b border-white/10 py-[13px] text-[0.8rem] last:border-0"
                            >
                                <span className="text-white/80">
                                    <i className={`fas ${icon} mr-2 text-[#f6a623]`} />
                                    {label}
                                </span>
                                <strong>{value}</strong>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
