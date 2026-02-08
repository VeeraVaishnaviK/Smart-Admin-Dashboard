import React from 'react';
import { Users, DollarSign, Activity, Monitor } from 'lucide-react';
import StatCard from '../components/StatCard';
import RevenueChart from '../components/RevenueChart';
import UserActivityChart from '../components/UserActivityChart';
import TrafficSourceChart from '../components/TrafficSourceChart';
import ActivityTable from '../components/ActivityTable';
import './Dashboard.css';

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1 className="dashboard-title">Dashboard Overview</h1>
                <p className="dashboard-subtitle">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="Total Users"
                    value="12,345"
                    change="+12%"
                    trend="up"
                    icon={Users}
                />
                <StatCard
                    title="Total Revenue"
                    value="$45,678"
                    change="+8%"
                    trend="up"
                    icon={DollarSign}
                />
                <StatCard
                    title="Active Sessions"
                    value="1,234"
                    change="-3%"
                    trend="down"
                    icon={Activity}
                />
                <StatCard
                    title="System Health"
                    value="98%"
                    change="+1%"
                    trend="up"
                    icon={Monitor}
                />
            </div>

            <div className="charts-grid-row">
                <div className="chart-col-lg">
                    <RevenueChart />
                </div>
                <div className="chart-col-sm">
                    <TrafficSourceChart />
                </div>
            </div>

            <div className="charts-grid-row">
                <div className="chart-col-sm">
                    <UserActivityChart />
                </div>
                <div className="chart-col-lg">
                    <ActivityTable />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
