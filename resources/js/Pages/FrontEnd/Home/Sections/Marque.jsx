const items = [
    'Crispy Fried Chicken',
    'Gourmet Burgers',
    'Artisan Pizzas',
    'Fresh Wraps & Rolls',
    'Loaded Fries',
    'Ice Cream Shakes',
    'Grilled Sandwiches',
];

export default function Marque() {
    return (
        <div className="overflow-hidden bg-[#e8281a] py-[13px] text-white">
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
