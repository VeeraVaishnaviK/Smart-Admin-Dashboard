import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    PieChart,
    Users,
    FileText,
    Settings,
    LogOut,
    ChevronLeft,
    ChevronRight
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ collapsed, toggleSidebar }) => {
    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: PieChart, label: 'Analytics', path: '/analytics' },
        { icon: Users, label: 'Users', path: '/users' },
        { icon: FileText, label: 'Reports', path: '/reports' }, // Placeholder route
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="logo-container">
                    <div className="logo-monitor">
                        <div className="logo-screen"></div>
                        <div className="logo-stand"></div>
                    </div>
                    {!collapsed && <span className="logo-text">AdminPanel</span>}
                </div>
                <button className="collapse-btn" onClick={toggleSidebar}>
                    {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                <ul>
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                            >
                                <item.icon size={20} />
                                {!collapsed && <span className="label">{item.label}</span>}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="sidebar-footer">
                <button className="nav-link logout-btn">
                    <LogOut size={20} />
                    {!collapsed && <span className="label">Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
