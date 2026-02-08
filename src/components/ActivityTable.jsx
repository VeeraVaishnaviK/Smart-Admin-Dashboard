import React from 'react';
import './ActivityTable.css';

const ActivityTable = () => {
    const activities = [
        { id: 1, user: 'Alice Johnson', action: 'Created new account', time: '2 mins ago', status: 'Completed' },
        { id: 2, user: 'Bob Smith', action: 'Updated profile', time: '1 hour ago', status: 'Pending' },
        { id: 3, user: 'Charlie Brown', action: 'Made a purchase', time: '4 hours ago', status: 'Completed' },
        { id: 4, user: 'Diana Prince', action: 'Logged out', time: '5 hours ago', status: 'Completed' },
        { id: 5, user: 'Evan Wright', action: 'Failed login attempt', time: '1 day ago', status: 'Failed' },
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed': return 'status-success';
            case 'Pending': return 'status-warning';
            case 'Failed': return 'status-error';
            default: return '';
        }
    };

    return (
        <div className="activity-card">
            <h3 className="card-title">Recent Activity</h3>
            <div className="table-responsive">
                <table className="activity-table">
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Action</th>
                            <th>Time</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {activities.map((item) => (
                            <tr key={item.id}>
                                <td className="font-medium">{item.user}</td>
                                <td className="text-muted">{item.action}</td>
                                <td className="text-muted">{item.time}</td>
                                <td>
                                    <span className={`status-badge ${getStatusColor(item.status)}`}>
                                        {item.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ActivityTable;
