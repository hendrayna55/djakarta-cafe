export { default as Modal } from '@/Components/FrontEnd/Modal';
export { container } from '@/Layouts/FrontEnd/container';

export const image = (path) => `/website-resource/frontend/images/${path}`;
export const section = 'scroll-mt-24 py-[88px]';
export const redButton = [
    'inline-flex items-center justify-center gap-[9px] rounded-full px-8 py-[14px]',
    'bg-gradient-to-br from-[#e8281a] to-[#c01e12] text-[0.93rem] font-semibold text-white',
    'shadow-[0_8px_24px_rgba(232,40,26,0.35)] transition',
    'hover:-translate-y-[3px] hover:shadow-[0_14px_34px_rgba(232,40,26,0.45)]',
].join(' ');
export const field = [
    'mt-[5px] w-full rounded-[9px] border-2 border-[#eee] bg-white px-[15px] py-[11px]',
    'text-[0.88rem] font-normal leading-[normal] text-[#1a1a1a]',
    'focus:border-[#e8281a] focus:ring-0',
    'dark:border-[#535960] dark:bg-[#17191c] dark:text-[#f5f2ee] dark:placeholder:text-[#aeb4bb]',
].join(' ');

export function Heading({ eyebrow, children, description, light = false }) {
    return (
        <div className="mb-12 text-center">
            <span
                className={`mb-1 block font-['Dancing_Script',cursive] text-[1.35rem] ${light ? 'text-[#a5d6bc]' : 'text-[#e8281a] dark:text-[#ff887b]'}`}
            >
                {eyebrow}
            </span>
            <h2
                className={`mb-3 font-['Playfair_Display',serif] text-[clamp(1.9rem,4vw,2.7rem)] font-black leading-[1.2] ${light ? 'text-white' : 'text-[#1a1a1a] dark:text-[#f5f2ee]'}`}
            >
                {children}
            </h2>
            <div className="mx-auto mb-3 h-1 w-[58px] rounded bg-gradient-to-r from-[#e8281a] to-[#f6a623]" />
            {description && (
                <p
                    className={`mx-auto max-w-[480px] text-[0.93rem] leading-[1.8] ${light ? 'text-white/70' : 'text-[#777] dark:text-[#c0c5ca]'}`}
                >
                    {description}
                </p>
            )}
        </div>
    );
}
