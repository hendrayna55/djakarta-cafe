import { Link } from '@inertiajs/react';
import VariableText from '@/Components/Global/VariableText';
import { container, Heading, section, useCafeDetails } from './Shared';

export default function Hours() {
    const { address, hours, whatsapp } = useCafeDetails();

    return (
        <section id="hours" className={`${section} bg-cafe-primary text-white`}>
            <div className={container}>
                <Heading
                    eyebrow="Berkunjung"
                    description="Rencanakan waktu Anda untuk singgah di Djakarta Cafe."
                    light
                >
                    Sampai jumpa di Osaka
                </Heading>
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="rounded-[18px] border border-white/15 bg-white/[0.08] p-7">
                        <h3 className="text-[0.95rem] font-bold text-cafe-tan">
                            <i className="fas fa-clock mr-2" aria-hidden="true" />
                            Jam operasional
                        </h3>
                        <VariableText
                            code="jam_operasional"
                            value={hours || 'Informasi jam operasional belum tersedia.'}
                            className="mt-4 leading-7"
                        />
                    </div>
                    <div className="rounded-[18px] border border-white/15 bg-white/[0.08] p-7">
                        <h3 className="text-[0.95rem] font-bold text-cafe-tan">
                            <i className="fas fa-map-marker-alt mr-2" aria-hidden="true" />
                            Alamat
                        </h3>
                        <VariableText
                            code="alamat"
                            value={address || 'Informasi alamat belum tersedia.'}
                            className="mt-4 leading-7"
                        />
                        {whatsapp && <p className="mt-3 text-sm text-white/80">{whatsapp}</p>}
                    </div>
                    <div className="rounded-[18px] border border-white/15 bg-white/[0.08] p-7">
                        <h3 className="text-[0.95rem] font-bold text-cafe-tan">
                            <i className="fas fa-utensils mr-2" aria-hidden="true" />
                            Pilihan menu
                        </h3>
                        <p className="mt-4 text-sm leading-7 text-white/80">
                            Lihat daftar menu sebelum berkunjung.
                        </p>
                        <Link
                            href={route('order.index')}
                            className="mt-4 inline-block rounded-full bg-white px-7 py-[11px] text-[0.88rem] font-bold text-cafe-primary transition hover:-translate-y-0.5 hover:bg-cafe-tertiary"
                        >
                            Jelajahi menu <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
