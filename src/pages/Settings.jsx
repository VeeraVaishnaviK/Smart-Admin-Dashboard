import React, { useState } from 'react';
import { User, Bell, Lock, Save, Camera } from 'lucide-react';
import './Settings.css';

const Settings = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="settings-page">
            <div className="page-header mb-6">
                <h1 className="page-title">Settings</h1>
                <p className="page-subtitle">Manage your account preferences and system configuration.</p>
            </div>

            <div className="settings-container">
                <div className="settings-sidebar">
                    <button
                        className={`settings-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                        onClick={() => setActiveTab('profile')}
                    >
                        <User size={18} />
                        <span>Profile</span>
                    </button>
                    <button
                        className={`settings-nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
                        onClick={() => setActiveTab('notifications')}
                    >
                        <Bell size={18} />
                        <span>Notifications</span>
                    </button>
                    <button
                        className={`settings-nav-item ${activeTab === 'security' ? 'active' : ''}`}
                        onClick={() => setActiveTab('security')}
                    >
                        <Lock size={18} />
                        <span>Security</span>
                    </button>
                </div>

                <div className="settings-content">
                    {activeTab === 'profile' && (
                        <div className="settings-section fade-in">
                            <h2 className="section-title">Public Profile</h2>
                            <div className="profile-upload">
                                <div className="avatar-large">A</div>
                                <button className="btn-secondary">
                                    <Camera size={16} />
                                    Change Avatar
                                </button>
                            </div>
                            <form className="settings-form">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input type="text" defaultValue="Admin User" />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input type="email" defaultValue="admin@dashboard.com" />
                                </div>
                                <div className="form-group">
                                    <label>Bio</label>
                                    <textarea defaultValue="Senior Administrator" rows="3"></textarea>
                                </div>
                                <button type="button" className="btn-primary mt-4">
                                    <Save size={16} />
                                    Save Changes
                                </button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="settings-section fade-in">
                            <h2 className="section-title">Notification Preferences</h2>
                            <div className="notification-list">
                                <div className="notification-item">
                                    <div>
                                        <h3 className="notif-title">Email Notifications</h3>
                                        <p className="notif-desc">Receive daily summaries and critical alerts.</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                                <div className="notification-item">
                                    <div>
                                        <h3 className="notif-title">Push Notifications</h3>
                                        <p className="notif-desc">Real-time alerts for system events.</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                                <div className="notification-item">
                                    <div>
                                        <h3 className="notif-title">Weekly Reports</h3>
                                        <p className="notif-desc">Get a weekly PDF report of system health.</p>
                                    </div>
                                    <label className="switch">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider round"></span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="settings-section fade-in">
                            <h2 className="section-title">Security Settings</h2>
                            <form className="settings-form">
                                <div className="form-group">
                                    <label>Current Password</label>
                                    <input type="password" />
                                </div>
                                <div className="form-group">
                                    <label>New Password</label>
                                    <input type="password" />
                                </div>
                                <div className="form-group">
                                    <label>Confirm New Password</label>
                                    <input type="password" />
                                </div>
                                <button type="button" className="btn-primary mt-4">
                                    Update Password
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
