import { useState } from 'react';
import VariableText from '@/Components/Global/VariableText';
import { container, field, Heading, redButton, section, useCafeDetails } from './Shared';

export default function Contact() {
    const [unavailable, setUnavailable] = useState(false);
    const { address, hours, whatsapp, email } = useCafeDetails();
    const contactDetails = [
        ['fa-map-marker-alt', 'Alamat', 'alamat', address],
        ['fa-phone-alt', 'WhatsApp', 'whatsapp_official', whatsapp],
        ['fa-envelope', 'Email', 'email_official', email],
        ['fa-clock', 'Jam operasional', 'jam_operasional', hours],
    ].filter(([, , , value]) => value);
    return (
        <section id="contact-section" className={section}>
            <div className={container}>
                <Heading
                    eyebrow="Hubungi kami"
                    description="Ada pertanyaan atau masukan? Kami ingin mendengar dari Anda."
                >
                    Mari berbincang
                </Heading>
                <div className="grid gap-6 lg:grid-cols-3">
                    <aside className="h-full rounded-[18px] bg-cafe-primary p-[38px] text-white">
                        <h3 className="font-['Playfair_Display',serif] text-2xl">Djakarta Cafe</h3>
                        <p className="mt-[7px] text-[0.88rem] text-white/60">
                            Informasi untuk menghubungi dan menemukan kami.
                        </p>
                        <div className="mt-[26px] space-y-5">
                            {contactDetails.length === 0 && (
                                <p className="text-sm text-white/70">
                                    Informasi kontak belum tersedia.
                                </p>
                            )}
                            {contactDetails.map(([icon, label, code]) => (
                                <div key={label} className="flex items-start gap-[13px]">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] bg-white/10 text-cafe-secondary-light">
                                        <i className={`fas ${icon}`} />
                                    </span>
                                    <div>
                                        <strong className="block text-[0.73rem] uppercase tracking-wider text-[#aaa]">
                                            {label}
                                        </strong>
                                        <VariableText code={code} className="text-[0.87rem]" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>
                    <form
                        className="grid gap-4 rounded-[18px] bg-white p-8 shadow-[0_6px_30px_rgba(77,48,4,0.09)] dark:bg-cafe-dark-card sm:grid-cols-2 lg:col-span-2"
                        onSubmit={(event) => {
                            event.preventDefault();
                            setUnavailable(true);
                        }}
                    >
                        <label className="text-[0.83rem] font-semibold text-cafe-primary dark:text-cafe-dark-text">
                            Nama *
                            <input className={field} name="name" required autoComplete="name" />
                        </label>
                        <label className="text-[0.83rem] font-semibold text-cafe-primary dark:text-cafe-dark-text">
                            Email *
                            <input
                                className={field}
                                type="email"
                                name="email"
                                required
                                autoComplete="email"
                            />
                        </label>
                        <label className="text-[0.83rem] font-semibold text-cafe-primary dark:text-cafe-dark-text">
                            Nomor telepon
                            <input className={field} type="tel" name="phone" autoComplete="tel" />
                        </label>
                        <label className="text-[0.83rem] font-semibold text-cafe-primary dark:text-cafe-dark-text">
                            Subjek *
                            <select className={field} name="subject">
                                {['Pertanyaan umum', 'Acara', 'Masukan', 'Kerja sama', 'Media'].map(
                                    (value) => (
                                        <option key={value}>{value}</option>
                                    ),
                                )}
                            </select>
                        </label>
                        <label className="text-[0.83rem] font-semibold text-cafe-primary dark:text-cafe-dark-text sm:col-span-2">
                            Pesan *
                            <textarea
                                className={field}
                                name="message"
                                rows={5}
                                required
                                placeholder="Tulis pesan Anda"
                            />
                        </label>
                        <div className="sm:col-span-2">
                            <button type="submit" className={redButton}>
                                <i className="fas fa-paper-plane" />
                                Kirim pesan
                            </button>
                            <p
                                className="mt-4 text-sm text-gray-500 dark:text-cafe-dark-muted"
                                role={unavailable ? 'alert' : undefined}
                            >
                                Formulir pesan belum terhubung dan belum mengirimkan data.
                                {email && (
                                    <>
                                        {' '}
                                        Silakan hubungi{' '}
                                        <a
                                            className="font-bold text-cafe-secondary-dark dark:text-cafe-secondary-light"
                                            href={`mailto:${email}`}
                                        >
                                            {email}
                                        </a>
                                        .
                                    </>
                                )}
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}
