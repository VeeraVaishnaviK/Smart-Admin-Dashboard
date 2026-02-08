import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import './Layout.css';

const Layout = () => {
    const [collapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => {
        setCollapsed(!collapsed);
    };

    return (
        <div className={`layout-container ${collapsed ? 'sidebar-collapsed' : ''}`}>
            <Sidebar collapsed={collapsed} toggleSidebar={toggleSidebar} />
            <div className="main-content">
                <Header />
                <main className="content-wrapper">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
