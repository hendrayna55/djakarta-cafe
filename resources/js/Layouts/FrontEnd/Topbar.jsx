import { container } from './container';

export default function Topbar() {
    return (
        <div className="bg-[#111] py-2 text-[0.82rem] text-[#aaa]">
            <div className={`${container} flex flex-wrap items-center justify-between gap-2`}>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <a href="tel:+810123456789">
                        <i className="fas fa-phone-alt mr-1 text-[#f6a623]" />
                        +81 060-0123-4567
                    </a>
                    <a href="mailto:djakartacafe@kenjipedia.com">
                        <i className="fas fa-envelope mr-1 text-[#f6a623]" />
                        djakartacafe@kenjipedia.com
                    </a>
                    <span>
                        <i className="fas fa-map-marker-alt mr-1 text-[#f6a623]" />
                        グランドハイツ玉津 1st floor, 2 Chome-7-2 Tamatsu, Higashinari Ward, Osaka, 537-0023
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="rounded-full bg-[#e8281a] px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase text-white">
                        <i className="fas fa-fire mr-1 text-[#f6a623]" />
                        Open Today!
                    </span>
                    <div className="flex gap-1">
                        {['facebook-f', 'instagram', 'tiktok', 'youtube'].map((name) => (
                            <a
                                key={name}
                                href="#"
                                aria-label={name}
                                className="flex h-[27px] w-[27px] items-center justify-center rounded-full bg-white/[0.08] text-xs text-[#bbb] hover:bg-[#e8281a] hover:text-white"
                            >
                                <i className={`fab fa-${name}`} />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
