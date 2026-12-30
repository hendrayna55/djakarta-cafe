import React from 'react'
import { StateProvider } from '@/Contexts/FrontEnd/StateProvider'
import { ModalStateProvider } from '@/Contexts/FrontEnd/ModalStateProvider'

const FrontEndProvider = ({children}) => {
    return (
        <StateProvider>
            <ModalStateProvider>{children}</ModalStateProvider>
        </StateProvider>
    )
}

export default FrontEndProvider