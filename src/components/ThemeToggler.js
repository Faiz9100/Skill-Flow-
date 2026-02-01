import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Palette, Check } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";


export function ThemeToggler() {
    const { theme, setTheme, themes } = useTheme();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="outline-none">
                <div className="theme-toggler-btn">
                    <Palette className={`theme-icon ${theme === 'crimson' ? 'crimson' : theme === 'ocean' ? 'ocean' : theme === 'midnight' ? 'midnight' : 'default'}`} />
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="theme-menu-content">
                {themes.map((t) => (
                    <DropdownMenuItem
                        key={t.id}
                        onClick={() => setTheme(t.id)}
                        className="theme-menu-item"
                    >
                        <span className={t.id === theme ? "theme-name active" : "theme-name"}>{t.name}</span>
                        {t.id === theme && <Check className="check-icon" />}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
