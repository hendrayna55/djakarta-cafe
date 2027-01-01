import { usePage } from '@inertiajs/react';
import { container } from './container';
import { toPlainText } from '@/utils/Global/richText';

export default function Topbar() {
    const { props } = usePage();
    const sh_variabel = props.sh_variabel ?? [];
    
    const whatsapp_official = sh_variabel.find((item) => item.code === 'whatsapp_official')?.value ?? '';
    const email_official = sh_variabel.find((item) => item.code === 'email_official')?.value ?? '';
    const alamat = toPlainText(sh_variabel.find((item) => item.code === 'alamat')?.value);
    const status_open = Number(sh_variabel.find((item) => item.code === 'status_open')?.value) === 1;

    const link_facebook = sh_variabel.find((item) => item.code === 'link_facebook')?.value ?? '';
    const link_instagram = sh_variabel.find((item) => item.code === 'link_instagram')?.value ?? '';
    const link_tiktok = sh_variabel.find((item) => item.code === 'link_tiktok')?.value ?? '';
    const link_youtube = sh_variabel.find((item) => item.code === 'link_youtube')?.value ?? '';
    const link_x = sh_variabel.find((item) => item.code === 'link_x')?.value ?? '';

    const socialLinks = {
        'facebook-f': `https://facebook.com/${link_facebook}`,
        'instagram': `https://instagram.com/${link_instagram}`,
        'tiktok': `https://tiktok.com/${link_tiktok}`,
        'youtube': `https://youtube.com/${link_youtube}`,
        'twitter': `https://twitter.com/${link_x}`,
    };
    
    return (
        <div className="bg-cafe-primary-dark py-2 text-[0.82rem] text-cafe-dark-muted">
            <div className={`${container} flex flex-wrap items-center justify-between gap-2`}>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    <a href={`tel:${whatsapp_official}`}>
                        <i className="fas fa-phone-alt mr-1 text-cafe-tan" />
                        {whatsapp_official}
                    </a>
                    <a href={`mailto:${email_official}`}>
                        <i className="fas fa-envelope mr-1 text-cafe-tan" />
                        {email_official}
                    </a>
                    <span>
                        <i className="fas fa-map-marker-alt mr-1 text-cafe-tan" />
                        {alamat}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <span className={`${status_open ? 'bg-[#3bd10e]' : 'bg-[#d13b3b]'} rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase text-white`}>
                        <i className="fas fa-fire mr-1 text-white" />
                        {status_open ? 'Open Today!' : 'Closed Today!'}
                    </span>
                    <div className="flex gap-1">
                        {Object.keys(socialLinks).map((name) => (
                            <a
                                key={name}
                                href={socialLinks[name] || '#'}
                                aria-label={name}
                                className="flex h-[27px] w-[27px] items-center justify-center rounded-full bg-white/[0.08] text-xs text-[#bbb] hover:bg-cafe-secondary hover:text-white"
                                target="_blank" rel="noopener noreferrer"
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