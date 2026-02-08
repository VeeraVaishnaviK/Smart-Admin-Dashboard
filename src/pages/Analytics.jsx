import React from 'react';
import SessionChart from '../components/SessionChart';
import DeviceStats from '../components/DeviceStats';
import UserActivityChart from '../components/UserActivityChart';
import './Analytics.css';

const Analytics = () => {
    return (
        <div className="analytics-page">
            <div className="page-header mb-6">
                <h1 className="page-title">Analytics</h1>
                <p className="page-subtitle">Deep dive into system performance and user behavior.</p>
            </div>

            <div className="analytics-grid">
                <div className="chart-col-full">
                    <SessionChart />
                </div>
                <div className="chart-col-half">
                    <DeviceStats />
                </div>
                <div className="chart-col-half">
                    {/* Reuse existing component for consistency */}
                    <UserActivityChart />
                </div>
            </div>

            <div className="audience-section mt-6">
                <div className="chart-card">
                    <h3 className="chart-title">Geographic Distribution</h3>
                    <div className="geo-placeholder">
                        <p className="text-muted">Map Visualization Placeholder</p>
                        <div className="geo-list">
                            <div className="geo-item">
                                <span>🇺🇸 United States</span>
                                <span className="font-bold">45%</span>
                            </div>
                            <div className="geo-item">
                                <span>🇮🇳 India</span>
                                <span className="font-bold">20%</span>
                            </div>
                            <div className="geo-item">
                                <span>🇬🇧 United Kingdom</span>
                                <span className="font-bold">15%</span>
                            </div>
                            <div className="geo-item">
                                <span>🇪🇺 Europe</span>
                                <span className="font-bold">10%</span>
                            </div>
                            <div className="geo-item">
                                <span>🌏 Others</span>
                                <span className="font-bold">10%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
