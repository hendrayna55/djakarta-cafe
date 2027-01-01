import '../../../css/frontend/all.min.css';
import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { HomeContext } from '@/Contexts/FrontEnd/HomeContext';
import { toPlainText } from '@/utils/Global/richText';
import Navbar from './Navbar';
import Topbar from './Topbar';
import Footer from './Footer';

export default function FrontEndLayout({ children, title }) {
    const { sh_variabel = [] } = usePage().props;
    const description = toPlainText(
        sh_variabel.find((item) => item.code === 'deskripsi_aplikasi')?.value,
    );
    const logo = sh_variabel.find((item) => item.code === 'logo_aplikasi')?.value ?? 'apps-logo.jpg';
    const [searchOpen, setSearchOpen] = useState(false);
    const [category, setCategory] = useState('all');
    const [search, setSearch] = useState('');
    const [cartCount, setCartCount] = useState(0);

    return (
        <HomeContext.Provider
            value={{
                searchOpen,
                setSearchOpen,
                category,
                setCategory,
                search,
                setSearch,
                cartCount,
                setCartCount,
            }}
        >
            <Head title={title}>
                <meta name="description" content={description} />
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Poppins:wght@300;400;500;600;700&family=Dancing+Script:wght@700&display=swap"
                    rel="stylesheet"
                />
                {logo && (
                    <link
                        rel="icon"
                        type="image/png"
                        href={`/website-resource/${logo}`}
                    />
                )}
            </Head>
            <div className="min-h-screen bg-white font-['Poppins',sans-serif] text-[#444] dark:bg-cafe-dark dark:text-cafe-dark-text">
                <Topbar />
                <Navbar />
                <main>{children}</main>
                <Footer />
                <a
                    href="#hero"
                    aria-label="Back to top"
                    className="fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-[10px] bg-cafe-secondary text-white shadow-lg hover:bg-cafe-secondary-dark"
                >
                    <i className="fas fa-chevron-up" />
                </a>
            </div>
        </HomeContext.Provider>
    );
}
