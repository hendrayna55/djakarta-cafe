import React, { createContext, useContext, useState } from 'react';
import { ModalAlert } from '@/Components/BackEnd/ui/modal';

const ModalContext = createContext();

export const ModalStateProvider = ({children}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [jenisAlert, setJenisAlert] = useState("warning");
    const [modalMessage, setModalMessage] = useState("");
    const [onSubmitModal, setOnSubmitModal] = useState(() => () => {});
    const [confirmAction, setConfirmAction] = useState(() => {});

    return (
        <ModalContext.Provider
            value={{
                isModalOpen, setIsModalOpen,
                jenisAlert, setJenisAlert,
                modalMessage, setModalMessage,
                confirmAction, setConfirmAction,
                onSubmitModal, setOnSubmitModal
            }}
        >
            <ModalAlert
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setJenisAlert("warning");
                    setModalMessage("");
                    setOnSubmitModal(() => () => {});
                }}
                jenisAlert={jenisAlert}
                isFullscreen={false}
                modalMessage={modalMessage}
                onSubmitModal={onSubmitModal}
            />

            {children}
        </ModalContext.Provider>
    )
}

export const useModalContext = () => useContext(ModalContext);