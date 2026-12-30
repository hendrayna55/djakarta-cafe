import React from 'react';
import { SidebarProvider, useSidebar } from '@/Contexts/BackEnd/SidebarContext';
import AppSidebar from '@/Layouts/BackEnd/AppSidebar';
import Backdrop from '@/Layouts/BackEnd/Backdrop';
import AppHeader from '@/Layouts/BackEnd/AppHeader';
import AppBackEnd from '@/Layouts/BackEnd/AppBackEnd';
import { Head, usePage } from '@inertiajs/react';

const LayoutContent = ({ children, title }) => {
  const { isExpanded } = useSidebar();

    return (
        <div className="min-h-screen bg-[#eef1f5] bg-[radial-gradient(ellipse_at_top_right,_#fff_0%,_transparent_45%),linear-gradient(145deg,_#eef1f5,_#e7ebf0)] text-slate-800 xl:flex dark:bg-[#151e2a] dark:bg-[radial-gradient(ellipse_at_top_right,_#293748_0%,_transparent_48%),linear-gradient(145deg,_#182331,_#111923)] dark:text-slate-100">
            <div>
                <AppSidebar />
                <Backdrop />
            </div>
            <div
                className={`min-w-0 flex-1 transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                isExpanded ? "lg:ml-[306px]" : "lg:ml-[106px]"
                }`}
            >
                <AppHeader title={title} />
                <div className="mx-auto max-w-(--breakpoint-2xl) p-4 md:p-6">
                    { children }
                </div>
            </div>
        </div>
    );
};

const BackEndLayout = ({ 
    children, 
    title = "Kenjipedia", 
    description = "Kenjipedia adalah aplikasi web dengan halaman publik untuk memperkenalkan layanan digital dan area admin untuk mengelola pengguna, order pembayaran, produk, serta wallet. Aplikasi juga menyediakan API berversi untuk integrasi dengan aplikasi klien melalui token.", 
    icon = "/website-resource/backend/images/logo/logo-kenjipedia-rounded.png"
}) => {
    const {props} = usePage();
    const sh_variabel = props?.sh_variabel ?? [];
    const deskripsi_aplikasi = sh_variabel.find(item => item.code === 'deskripsi_aplikasi')?.value ?? '';
    const logo_aplikasi = sh_variabel.find(item => item.code === "logo_aplikasi")?.value ?? '';

    return (
        <AppBackEnd>
            <SidebarProvider>
                <Head title={title}>
                    <meta name="description" content={deskripsi_aplikasi ?? description} />
                    <link rel="icon" type="image/png" href={`/website-resource/backend/images/logo/${logo_aplikasi}` ?? icon} />
                </Head>
                <LayoutContent title={title}>{children}</LayoutContent>
            </SidebarProvider>
        </AppBackEnd>
    );
};

export default BackEndLayout