import React, { useState, useEffect } from 'react';
import { Search, Bell, Sun, Moon, User } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <header className="header">
            <div className="search-bar">
                <Search className="search-icon" size={20} />
                <input type="text" placeholder="Search..." />
            </div>

            <div className="header-actions">
                <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle Theme">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <button className="icon-btn relative">
                    <Bell size={20} />
                    <span className="badge"></span>
                </button>
                <div className="profile-menu">
                    <div className="avatar">
                        <User size={20} />
                        <span className="status-dot"></span>
                    </div>
                    <span className="username">Admin</span>
                </div>
            </div>
        </header>
    );
};

export default Header;
