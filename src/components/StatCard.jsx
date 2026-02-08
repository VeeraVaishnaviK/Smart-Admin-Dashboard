import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import './StatCard.css';

const StatCard = ({ title, value, change, trend, icon: Icon }) => {
    const isPositive = trend === 'up';

    return (
        <div className="stat-card">
            <div className="stat-header">
                <span className="stat-title">{title}</span>
                <div className="stat-icon-bg">
                    <Icon size={20} className="stat-icon" />
                </div>
            </div>
            <div className="stat-body">
                <h3 className="stat-value">{value}</h3>
                <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
                    {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                    <span>{change}</span>
                </div>
            </div>
        </div>
    );
};

export default StatCard;
