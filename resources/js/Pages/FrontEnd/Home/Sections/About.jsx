import VariableText from '@/Components/Global/VariableText';
import { container, redButton, section, useContent } from './Shared';

export default function About() {
    const { settings } = useContent();

    return (
        <section id="about" className={`${section} bg-white dark:bg-cafe-dark`}>
            <div className={`${container} grid items-center gap-12 lg:grid-cols-12`}>
                <figure className="lg:col-span-5">
                    <img
                        src={`/website-resource/${settings.about_image}`}
                        alt="Hidangan di Djakarta Cafe"
                        className="h-[440px] w-full rounded-[18px] object-cover shadow-[0_20px_60px_rgba(77,48,4,0.18)]"
                    />
                </figure>
                <div className="lg:col-span-7">
                    <span className="mb-1 block font-['Dancing_Script',cursive] text-[1.35rem] text-cafe-secondary-dark dark:text-cafe-secondary-light">
                        Tentang kami
                    </span>
                    <h2 className="mb-3 font-['Playfair_Display',serif] text-[clamp(1.9rem,4vw,2.7rem)] font-black leading-[1.2] text-cafe-primary dark:text-cafe-dark-text">
                        {settings.about_title}
                    </h2>
                    <div className="mb-4 h-1 w-[58px] rounded bg-gradient-to-r from-cafe-secondary to-cafe-earth" />
                    <VariableText
                        code="about_text"
                        value={settings.about_text}
                        className="text-[0.93rem] leading-[1.8] text-[#66594d] dark:text-cafe-dark-muted"
                    />
                    <a href="#menu" className={`${redButton} mt-7`}>
                        <i className="fas fa-book-open" aria-hidden="true" />
                        Lihat Menu
                    </a>
                </div>
            </div>
        </section>
    );
}
