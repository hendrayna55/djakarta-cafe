import React, { createContext, useContext, useState } from 'react';

const ModalContext = createContext();

export const ModalStateProvider = ({children}) => {
    const [isModalOpen, setIsModalOpen] = useState({
        success: false,
        error: false,
        payment: false,
        confirm: false,
    });

    const [modalMessage, setModalMessage] = useState({
        success: "Berhasil",
        error: "Error",
        confirm: "Apakan anda yakin?"
    });

    const [confirmAction, setConfirmAction] = useState(() => {});

    return (
        <ModalContext.Provider
            value={{
                isModalOpen, setIsModalOpen,
                modalMessage, setModalMessage,
                confirmAction, setConfirmAction,
            }}
        >
            {children}
            {/* <ModalSuccess
                isOpen={isModalOpen.success}
                message={modalMessage.success}
                onClose={() => setIsModalOpen({...isModalOpen, success: false})}
            />
            <ModalError
                isOpen={isModalOpen.error}
                message={modalMessage.error}
                onClose={() => setIsModalOpen({...isModalOpen, error: false})}
            /> */}
        </ModalContext.Provider>
    )
}

export const useModalContext = () => useContext(ModalContext);