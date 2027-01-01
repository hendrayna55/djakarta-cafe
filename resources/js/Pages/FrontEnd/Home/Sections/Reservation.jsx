import { useState } from 'react';
import VariableText from '@/Components/Global/VariableText';
import { container, field, Heading, redButton, section, useCafeDetails } from './Shared';

const guestOptions = [
    '1 orang',
    '2 orang',
    '3 - 4 orang',
    '5 - 6 orang',
    '7 - 10 orang',
    'Lebih dari 10 orang',
];

const labelClassName = 'text-[0.83rem] font-semibold text-cafe-primary dark:text-cafe-dark-text';

export default function Reservation() {
    const [unavailable, setUnavailable] = useState(false);
    const { address, hours, whatsapp } = useCafeDetails();
    const contactDetails = [
        { icon: 'fa-clock', label: 'Jam operasional', code: 'jam_operasional', value: hours },
        { icon: 'fa-phone-alt', label: 'WhatsApp', code: 'whatsapp_official', value: whatsapp },
        { icon: 'fa-map-marker-alt', label: 'Alamat', code: 'alamat', value: address },
    ].filter((detail) => detail.value);

    function handleSubmit(event) {
        event.preventDefault();
        setUnavailable(true);
    }

    return (
        <section
            id="reservation"
            className={`${section} bg-cafe-surface dark:bg-cafe-dark-surface`}
        >
            <div className={container}>
                <Heading
                    eyebrow="Reservasi"
                    description="Rencanakan kunjungan Anda bersama keluarga atau teman."
                >
                    Siapkan waktu untuk bersantap
                </Heading>
                <div className="grid items-start gap-6 lg:grid-cols-3">
                    <aside className="rounded-[18px] bg-cafe-primary p-9 text-white">
                        <h3 className="font-['Playfair_Display',serif] text-[1.3rem]">
                            Informasi kunjungan
                        </h3>
                        <p className="mt-2 text-[0.85rem] text-white/55">
                            Periksa informasi berikut sebelum mengunjungi kami.
                        </p>
                        <div className="mt-[26px] space-y-4">
                            {contactDetails.length === 0 && (
                                <p className="text-sm text-white/70">
                                    Informasi kontak belum tersedia.
                                </p>
                            )}
                            {contactDetails.map(({ icon, label, code }) => (
                                <div key={label} className="flex items-center gap-4">
                                    <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[11px] bg-white/10 text-lg text-cafe-secondary-light">
                                        <i className={`fas ${icon}`} />
                                    </span>
                                    <div>
                                        <strong className="block text-[0.78rem] uppercase tracking-[0.8px] text-[#ccc]">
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
                        onSubmit={handleSubmit}
                    >
                        <label className={labelClassName}>
                            Nama lengkap *
                            <input className={field} name="name" required autoComplete="name" />
                        </label>
                        <label className={labelClassName}>
                            Nomor telepon *
                            <input
                                className={field}
                                type="tel"
                                name="phone"
                                required
                                autoComplete="tel"
                            />
                        </label>
                        <label className={labelClassName}>
                            Email *
                            <input
                                className={field}
                                type="email"
                                name="email"
                                required
                                autoComplete="email"
                            />
                        </label>
                        <label className={labelClassName}>
                            Jumlah tamu *
                            <select className={field} name="guests">
                                {guestOptions.map((value) => (
                                    <option key={value}>{value}</option>
                                ))}
                            </select>
                        </label>
                        <label className={labelClassName}>
                            Tanggal *
                            <input className={field} type="date" name="date" required />
                        </label>
                        <label className={labelClassName}>
                            Waktu yang diinginkan *
                            <input className={field} type="time" name="time" required />
                        </label>
                        <label className={`${labelClassName} sm:col-span-2`}>
                            Catatan
                            <textarea
                                className={field}
                                name="requests"
                                rows={3}
                                placeholder="Kebutuhan atau permintaan khusus"
                            />
                        </label>
                        <button type="submit" className={`${redButton} sm:col-span-2`}>
                            <i className="fas fa-calendar-check" />
                            Kirim permintaan reservasi
                        </button>
                        <p
                            className="text-sm text-gray-500 dark:text-cafe-dark-muted sm:col-span-2"
                            role={unavailable ? 'alert' : undefined}
                        >
                            Reservasi online belum terhubung; formulir ini belum mengirimkan data.
                            {whatsapp && ` Silakan hubungi ${whatsapp} untuk reservasi.`}
                        </p>
                    </form>
                </div>
            </div>
        </section>
    );
}
