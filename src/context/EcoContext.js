import React, { createContext, useContext, useState } from 'react';

const EcoContext = createContext();

export function EcoProvider({ children }) {
    const [results, setResults] = useState(null);
    const [formData, setFormData] = useState(null);

    return (
        <EcoContext.Provider value={{ results, setResults, formData, setFormData }}>
            {children}
        </EcoContext.Provider>
    );
}

export function useEco() {
    return useContext(EcoContext);
}