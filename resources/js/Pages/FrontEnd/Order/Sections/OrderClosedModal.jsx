import Modal from '@/Components/FrontEnd/Modal';

export default function OrderClosedModal({ open, onClose }) {
    return (
        <Modal open={open} onClose={onClose} title="Cafe sedang tidak menerima pesanan">
            <div className="text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cafe-selection text-2xl text-cafe-secondary-dark dark:bg-cafe-dark-selection dark:text-cafe-secondary-light">
                    <i className="fas fa-mug-hot" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-['Playfair_Display',serif] text-2xl font-bold text-cafe-primary dark:text-cafe-dark-text">
                    Cafe sedang tidak menerima pesanan
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#777] dark:text-cafe-dark-muted">
                    Anda tetap bisa melihat menu kami. Silakan kembali lagi nanti untuk memesan.
                </p>
                <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-xl bg-cafe-secondary px-8 py-3 text-sm font-semibold text-white transition hover:bg-cafe-secondary-dark"
                >
                    Lihat menu
                </button>
            </div>
        </Modal>
    );
}
