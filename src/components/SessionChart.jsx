import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import '../components/RevenueChart.css';

const data = [
    { time: '00:00', sessions: 120 },
    { time: '04:00', sessions: 80 },
    { time: '08:00', sessions: 450 },
    { time: '12:00', sessions: 980 },
    { time: '16:00', sessions: 850 },
    { time: '20:00', sessions: 340 },
    { time: '23:59', sessions: 150 },
];

const SessionChart = () => {
    return (
        <div className="chart-card">
            <h3 className="chart-title">Session Trends (24h)</h3>
            <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" opacity={0.3} />
                        <XAxis dataKey="time" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
                            itemStyle={{ color: 'var(--text-primary)' }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="sessions" stroke="#E10600" strokeWidth={3} dot={{ r: 4, fill: '#E10600' }} activeDot={{ r: 6 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default SessionChart;
