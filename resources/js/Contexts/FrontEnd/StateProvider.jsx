import React, { createContext, useContext, useState } from 'react'

const StateContext = createContext({
    sharedArray: [],
    setSharedArray: () => {},
    loading: false,
    setLoading: () => {},
    theme: 'light',
    setTheme: () => {},
});

export const StateProvider = ({ children }) => {
    const [sharedArray, setSharedArray] = useState([]);
    const [loading, setLoading] = useState(false);
    const [theme, setTheme] = useState(() =>
        typeof window !== 'undefined' && window.localStorage.getItem('theme') === 'dark'
            ? 'dark'
            : 'light'
    );

    React.useEffect(() => {
        window.localStorage.setItem('theme', theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
    }, [theme]);

    return (
        <StateContext.Provider value={{sharedArray, setSharedArray, loading, setLoading, theme, setTheme}}>
            {children}
        </StateContext.Provider>
    )
}

export const useStateContext = () => useContext(StateContext);