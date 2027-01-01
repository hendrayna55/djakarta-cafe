const button =
    'flex h-8 w-8 items-center justify-center rounded-full text-cafe-secondary-dark transition hover:bg-cafe-selection disabled:cursor-not-allowed disabled:opacity-30 dark:text-cafe-secondary-light dark:hover:bg-cafe-dark-selection';

export default function QuantityStepper({ value, label, onChange, canIncrease = true }) {
    return (
        <div className="inline-flex items-center gap-1 rounded-full border border-cafe-border p-0.5 dark:border-cafe-dark-border">
            <button
                type="button"
                disabled={value === 0}
                onClick={() => onChange(value - 1)}
                aria-label={`Kurangi ${label}`}
                className={button}
            >
                <i className="fas fa-minus text-xs" aria-hidden="true" />
            </button>
            <span className="min-w-[1.75rem] text-center text-sm font-semibold tabular-nums">
                {value}
            </span>
            <button
                type="button"
                disabled={!canIncrease}
                onClick={() => onChange(value + 1)}
                aria-label={`Tambah ${label}`}
                className={button}
            >
                <i className="fas fa-plus text-xs" aria-hidden="true" />
            </button>
        </div>
    );
}
