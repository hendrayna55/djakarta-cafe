export default function Checkbox({ className = '', ...props }) {
    return (
        <input
            {...props}
            type="checkbox"
            className={
                'rounded border-gray-300 text-cafe-secondary shadow-sm focus:ring-cafe-secondary dark:border-gray-700 dark:bg-gray-900 dark:focus:ring-cafe-secondary dark:focus:ring-offset-gray-800 ' +
                className
            }
        />
    );
}
