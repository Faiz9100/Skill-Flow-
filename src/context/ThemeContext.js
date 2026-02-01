import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem('skillflow-theme') || 'default';
    });

    useEffect(() => {
        const root = window.document.documentElement;

        // Remove all previous theme classes
        root.classList.remove('default', 'theme-midnight', 'theme-crimson', 'theme-ocean');

        // Add new theme class (if not default, although keeping default clean is fine too, 
        // but the css uses :root for default and .theme-xxx for others. 
        // If 'default' is selected, we just remove others.)
        if (theme !== 'default') {
            root.classList.add(`theme-${theme}`);
        }

        localStorage.setItem('skillflow-theme', theme);
    }, [theme]);

    // Provide themes list for the UI
    const themes = [
        { id: 'default', name: 'Light' },
        { id: 'midnight', name: 'Midnight' },
        { id: 'crimson', name: 'Crimson' },
        { id: 'ocean', name: 'Ocean' },
    ];

    return (
        <ThemeContext.Provider value={{ theme, setTheme, themes }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
