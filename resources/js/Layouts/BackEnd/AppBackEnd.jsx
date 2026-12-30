import "../../../css/backend.css";
import React, { StrictMode, useEffect } from 'react';
import { ThemeProvider } from '@/Contexts/BackEnd/ThemeContext';
import { AppWrapper } from '@/Components/BackEnd/common/PageMeta';
import ScrollToTop from '@/Components/BackEnd/common/ScrollToTop';
import { ModalStateProvider } from "@/Contexts/BackEnd/ModalStateProvider";
import { AuthProvider } from "@/Contexts/BackEnd/AuthContext";
import { Toaster } from "@/Components/Global/ui/sonner";

const AppBackEnd = ({children, nav = ""}) => {
    return (
        <StrictMode>
            <ThemeProvider>
                <ModalStateProvider>
                    <AuthProvider>
                        <AppWrapper>
                            <ScrollToTop />
                            <>
                                {children}
                            </>
                            <Toaster closeButton richColors={false} />
                        </AppWrapper>
                    </AuthProvider>
                </ModalStateProvider>
            </ThemeProvider>
        </StrictMode>
    )
}

export default AppBackEnd;