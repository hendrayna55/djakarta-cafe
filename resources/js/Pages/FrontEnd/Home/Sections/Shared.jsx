import { usePage } from '@inertiajs/react';

export { default as Modal } from '@/Components/FrontEnd/Modal';
export { container } from '@/Layouts/FrontEnd/container';

export const image = (path) => `/website-resource/frontend/images/${path}`;
export const section = 'scroll-mt-24 py-[88px]';
export const redButton = [
    'inline-flex items-center justify-center gap-[9px] rounded-full px-8 py-[14px]',
    'bg-gradient-to-br from-cafe-secondary to-cafe-secondary-dark text-[0.93rem] font-semibold text-white',
    'shadow-[0_8px_24px_rgba(223,34,40,0.25)] transition',
    'hover:-translate-y-[3px] hover:shadow-[0_14px_34px_rgba(223,34,40,0.35)]',
].join(' ');
export const field = [
    'mt-[5px] w-full rounded-[9px] border-2 border-cafe-border bg-white px-[15px] py-[11px]',
    'text-[0.88rem] font-normal leading-[normal] text-cafe-primary',
    'focus:border-cafe-secondary focus:ring-0',
    'dark:border-cafe-dark-border dark:bg-cafe-dark dark:text-cafe-dark-text dark:placeholder:text-[#aeb4bb]',
].join(' ');

export function useCafeDetails() {
    const { sh_variabel = [] } = usePage().props;
    const value = (code) => sh_variabel.find((item) => item.code === code)?.value ?? '';

    return {
        address: value('alamat'),
        hours: value('jam_operasional'),
        whatsapp: value('whatsapp_official'),
        email: value('email_official'),
    };
}

export function Heading({ eyebrow, children, description, light = false }) {
    return (
        <div className="mb-12 text-center">
            <span
                className={`mb-1 block font-['Dancing_Script',cursive] text-[1.35rem] ${light ? 'text-cafe-tan' : 'text-cafe-secondary-dark dark:text-cafe-secondary-light'}`}
            >
                {eyebrow}
            </span>
            <h2
                className={`mb-3 font-['Playfair_Display',serif] text-[clamp(1.9rem,4vw,2.7rem)] font-black leading-[1.2] ${light ? 'text-white' : 'text-cafe-primary dark:text-cafe-dark-text'}`}
            >
                {children}
            </h2>
            <div className="mx-auto mb-3 h-1 w-[58px] rounded bg-gradient-to-r from-cafe-secondary to-cafe-earth" />
            {description && (
                <p
                    className={`mx-auto max-w-[480px] text-[0.93rem] leading-[1.8] ${light ? 'text-white/80' : 'text-[#66594d] dark:text-cafe-dark-muted'}`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
