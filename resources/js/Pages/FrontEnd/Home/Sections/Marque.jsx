const items = ['Djakarta Cafe', 'Rasa Indonesia', 'Osaka, Japan', 'Selamat Datang'];

export default function Marque() {
    return (
        <div className="overflow-hidden border-y border-cafe-tan/30 bg-cafe-primary py-4 text-cafe-tertiary">
            <div className="flex w-max motion-safe:animate-marquee">
                {[0, 1].map((copy) => (
                    <div
                        key={copy}
                        aria-hidden={copy === 1 || undefined}
                        className="flex shrink-0 gap-[38px] pr-[38px] text-[0.86rem] font-medium"
                    >
                        {items.map((item) => (
                            <span key={item} className="whitespace-nowrap">
                                <i className="fas fa-circle mr-2.5 text-[0.55rem] text-white/55" />
                                {item}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}
