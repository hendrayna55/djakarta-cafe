import { usePage } from '@inertiajs/react';
import { isHtml } from '@/utils/Global/richText';

/**
 * Menampilkan nilai variabel sesuai tipenya.
 * Hanya variabel tipe 1 yang boleh dirender sebagai HTML.
 */
export default function VariableText({ code, value, as: Tag = 'div', className = '' }) {
    const { sh_variabel = [] } = usePage().props;
    const variable = sh_variabel.find((item) => item.code === code);
    const text = value ?? variable?.value ?? '';

    if (Number(variable?.type) === 1 && isHtml(text)) {
        return (
            <Tag className={`rich-text ${className}`} dangerouslySetInnerHTML={{ __html: text }} />
        );
    }

    return <Tag className={`whitespace-pre-line ${className}`}>{text}</Tag>;
}
