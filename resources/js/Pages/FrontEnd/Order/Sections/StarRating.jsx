export default function StarRating({ value = 0, label, onRate }) {
    return (
        <div role="group" aria-label={`Nilai ${label}`} className="flex items-center gap-0.5">
            <span className="mr-2 text-xs text-[#777] dark:text-cafe-dark-muted">
                {value ? 'Penilaian Anda' : 'Beri nilai'}
            </span>
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onRate(star)}
                    aria-label={`${star} bintang`}
                    aria-pressed={value === star}
                    className="p-0.5 text-amber-500 transition hover:scale-125"
                >
                    <i className={`${star <= value ? 'fas' : 'far'} fa-star`} aria-hidden="true" />
                </button>
            ))}
        </div>
    );
}
