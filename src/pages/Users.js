import React, { useState, useEffect } from 'react';
import '../styles/users.css';

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                console.log('Fetching users from MongoDB...');
                const response = await fetch('http://localhost:5000/api/auth/users');
                const data = await response.json();
                console.log('Users data:', data);
                
                setUsers(data.users || []);
                setError('');
            } catch (err) {
                console.error('Error fetching users:', err);
                setError('Could not fetch users: ' + err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) {
        return <div className="users-container"><p>Loading users...</p></div>;
    }

    return (
        <div className="users-container">
            <div className="users-card">
                <h2>📊 MongoDB में Saved Users</h2>
                
                {error && <div className="error-message">{error}</div>}
                
                {users.length === 0 ? (
                    <p className="no-users">कोई users नहीं है। पहले signup करो!</p>
                ) : (
                    <div className="users-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Registration Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, index) => (
                                    <tr key={user._id}>
                                        <td>{index + 1}</td>
                                        <td>{user.name}</td>
                                        <td>{user.email}</td>
                                        <td>{new Date(user.createdAt).toLocaleDateString('hi-IN')}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                
                <p className="total">कुल Users: <strong>{users.length}</strong></p>
                <button onClick={() => window.location.reload()} className="refresh-btn">
                    🔄 Refresh
                </button>
            </div>
        </div>
    );
}

export default Users;
