import { useState } from 'react';
import { container } from './Shared';

export default function NewsLetter() {
    const [unavailable, setUnavailable] = useState(false);
    return (
        <section
            id="newsletter"
            className="relative overflow-hidden bg-gradient-to-br from-cafe-primary to-cafe-primary-dark py-20 text-center text-white"
        >
            <div className={`${container} relative`}>
                <span className="block font-['Dancing_Script',cursive] text-[1.35rem] text-cafe-tan">
                    Tetap terhubung
                </span>
                <h2 className="mt-1 font-['Playfair_Display',serif] text-[2.1rem] font-bold">
                    Kabar dari Djakarta Cafe
                </h2>
                <p className="mt-4 text-white/80">Dapatkan kabar terbaru dari kami.</p>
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
                        aria-label="Alamat email"
                        placeholder="Alamat email Anda"
                        className="min-w-0 flex-1 rounded-xl border-0 bg-white px-[22px] py-[14px] text-[0.9rem] text-[#333] focus:ring-2 focus:ring-cafe-tan min-[541px]:rounded-full"
                    />
                    <button
                        type="submit"
                        className="rounded-xl bg-cafe-tertiary px-[26px] py-[14px] text-[0.9rem] font-bold text-cafe-primary transition hover:bg-cafe-tan min-[541px]:rounded-full"
                    >
                        <i className="fas fa-paper-plane mr-1" />
                        Berlangganan
                    </button>
                </form>
                <p
                    className="mt-[11px] text-[0.76rem] text-white/60"
                    role={unavailable ? 'alert' : undefined}
                >
                    Pendaftaran newsletter belum terhubung dan belum menyimpan alamat email.
                </p>
            </div>
        </section>
    );
}
