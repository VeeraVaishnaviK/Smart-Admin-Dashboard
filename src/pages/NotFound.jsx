import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center" style={{ minHeight: '60vh' }}>
            <h1 className="text-4xl font-bold text-primary mb-4" style={{ color: 'var(--color-primary)' }}>404</h1>
            <h2 className="text-xl font-semibold mb-2">Page Not Found</h2>
            <p className="text-muted mb-6">The page you are looking for does not exist.</p>
            <Link
                to="/dashboard"
                className="px-4 py-2 rounded-md"
                style={{
                    backgroundColor: 'var(--color-primary)',
                    color: '#fff',
                    fontWeight: 500
                }}
            >
                Go to Dashboard
            </Link>
        </div>
    );
};

export default NotFound;
