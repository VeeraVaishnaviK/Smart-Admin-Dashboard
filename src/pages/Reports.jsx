import React from 'react';
import ActivityTable from '../components/ActivityTable';

const Reports = () => {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Reports</h1>
            <p className="text-muted mb-6">Detailed activity reports and logs.</p>
            <ActivityTable />
        </div>
    );
};

export default Reports;
