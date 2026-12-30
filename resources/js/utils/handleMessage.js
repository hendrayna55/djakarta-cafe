export const handleResponseError = ({
    error,
    setIsModalOpen,
    setOnSubmitModal,
    setJenisAlert,
    setModalMessage
}) => {
    console.log('error => ', error);
    const status = error.response.status;
    setIsModalOpen(true);
    setOnSubmitModal(() => () => setIsModalOpen(false));
    if (status == 422) {
        setJenisAlert("warning");
        const errors = error.response.data;
        const messages = Object.values(errors).flat();
        setModalMessage(messages);
    } else {
        setJenisAlert("error");
        setModalMessage(error.response.data.message);
    }
}

export const handleResponseSuccess = ({
    response,
    setIsModalOpen,
    setOnSubmitModal,
    setJenisAlert,
    setModalMessage,
    handleAfter,
}) => {
    console.log('response => ', response);
    setJenisAlert("success");
    setModalMessage(response.data.message);
    setIsModalOpen(true);
    setOnSubmitModal(() => () => {
        setIsModalOpen(false)
        handleAfter();
    });

}