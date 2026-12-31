export default function PrimaryButton({
    className = '',
    disabled,
    children,
    ...props
}) {
    return (
        <button
            {...props}
            className={
                `inline-flex items-center rounded-md border border-transparent bg-cafe-primary px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white transition duration-150 ease-in-out hover:bg-cafe-primary-dark focus:bg-cafe-primary-dark focus:outline-none focus:ring-2 focus:ring-cafe-secondary focus:ring-offset-2 active:bg-cafe-primary-dark dark:bg-cafe-tertiary dark:text-cafe-primary dark:hover:bg-white dark:focus:bg-white dark:focus:ring-offset-cafe-dark-card dark:active:bg-cafe-border ${
                    disabled && 'opacity-25'
                } ` + className
            }
            disabled={disabled}
        >
            {children}
        </button>
    );
}
