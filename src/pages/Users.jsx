import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Edit, Trash2, UserPlus } from 'lucide-react';
import './Users.css';

const MOCK_USERS = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", status: "Active", lastLogin: "2 mins ago" },
    { id: 2, name: "Bob Smith", email: "bob@example.com", role: "Editor", status: "Inactive", lastLogin: "4 hours ago" },
    { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Viewer", status: "Active", lastLogin: "1 day ago" },
    { id: 4, name: "Diana Prince", email: "diana@example.com", role: "Admin", status: "Active", lastLogin: "2 days ago" },
    { id: 5, name: "Evan Wright", email: "evan@example.com", role: "Editor", status: "Active", lastLogin: "5 mins ago" },
    { id: 6, name: "Frank White", email: "frank@example.com", role: "Viewer", status: "Inactive", lastLogin: "1 week ago" },
    { id: 7, name: "Grace Lee", email: "grace@example.com", role: "Editor", status: "Active", lastLogin: "3 hours ago" },
];

const Users = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");

    const filteredUsers = MOCK_USERS.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = roleFilter === "All" || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    return (
        <div className="users-page">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Users</h1>
                    <p className="page-subtitle">Manage user access and roles.</p>
                </div>
                <button className="btn-primary">
                    <UserPlus size={18} />
                    <span>Add User</span>
                </button>
            </div>

            <div className="users-controls">
                <div className="search-wrapper">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="filter-wrapper">
                    <Filter size={20} className="filter-icon" />
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                        className="role-select"
                    >
                        <option value="All">All Roles</option>
                        <option value="Admin">Admin</option>
                        <option value="Editor">Editor</option>
                        <option value="Viewer">Viewer</option>
                    </select>
                </div>
            </div>

            <div className="users-table-container">
                <table className="users-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Last Login</th>
                            <th className="text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => (
                            <tr key={user.id}>
                                <td>
                                    <div className="user-info">
                                        <div className="user-avatar">{user.name.charAt(0)}</div>
                                        <div>
                                            <div className="user-name">{user.name}</div>
                                            <div className="user-email">{user.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className={`role-badge role-${user.role.toLowerCase()}`}>{user.role}</span>
                                </td>
                                <td>
                                    <span className={`status-indicator status-${user.status.toLowerCase()}`}>
                                        <span className="dot"></span>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="text-muted">{user.lastLogin}</td>
                                <td className="text-right">
                                    <div className="action-buttons">
                                        <button className="action-btn edit" title="Edit">
                                            <Edit size={16} />
                                        </button>
                                        <button className="action-btn delete" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredUsers.length === 0 && (
                    <div className="empty-state">
                        <p>No users found matching your criteria.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Users;
