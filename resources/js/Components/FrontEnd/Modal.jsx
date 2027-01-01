import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { useEffect } from 'react';

function getModalPanelClass(variant) {
    switch (variant) {
        case 'search':
            return 'max-w-[680px] text-white';
        case 'gallery':
            return 'max-w-[880px] text-white';
        case 'menu':
            return 'max-w-[800px] overflow-hidden rounded-[22px] bg-white shadow-xl dark:bg-cafe-dark-card dark:text-cafe-dark-text';
        default:
            return 'max-w-3xl rounded-2xl bg-white p-6 shadow-xl dark:bg-cafe-dark-card dark:text-cafe-dark-text sm:p-8';
    }
}

export default function Modal({ open, onClose, title, children, variant = 'default' }) {
    useEffect(() => {
        if (!open) return;
        const handleEscape = (event) => {
            if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEscape, true);
        return () => window.removeEventListener('keydown', handleEscape, true);
    }, [open, onClose]);

    const dark = variant === 'search' || variant === 'gallery';
    const panelClass = getModalPanelClass(variant);
    return (
        <Dialog open={open} onClose={onClose} className="relative z-50">
            <div
                className={`fixed inset-0 ${dark ? 'bg-cafe-dark/95' : 'bg-cafe-dark/80 backdrop-blur-sm'}`}
                aria-hidden="true"
            />
            <div className="fixed inset-0 overflow-y-auto">
                <div
                    className={`flex min-h-full justify-center p-4 ${variant === 'search' ? 'items-start pt-[78px]' : 'items-center'}`}
                >
                    {/* Modal dirender di luar layout, jadi font harus dipasang ulang */}
                    <DialogPanel
                        className={`relative w-full font-['Poppins',sans-serif] ${panelClass}`}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Close"
                            className={`absolute z-10 flex h-[38px] w-[38px] items-center justify-center rounded-full transition hover:bg-cafe-secondary hover:text-white ${dark ? '-top-12 right-0 bg-white/10 text-white' : 'right-4 top-4 bg-[#f2f2f2] text-[#333] dark:bg-[#454b51] dark:text-white dark:hover:bg-cafe-secondary'}`}
                        >
                            <i className="fas fa-times" />
                        </button>
                        <DialogTitle className="sr-only">{title}</DialogTitle>
                        {children}
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
}
