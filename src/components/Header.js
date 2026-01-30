import React from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/header.css';

function Header() {
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        window.location.href = '/';
    };

    return (
        <header className="header">
            <div className="container">
                <div className="logo">MyWebsite</div>
                <nav className="nav">
                    <a href="/">Home</a>
                    <a href="/#about">About</a>
                    <a href="/users">Users Data</a>
                    <a href="/jwt-test">JWT Test</a>
                    {user ? (
                        <div className="user-menu">
                            <span>Hi, {user.name}</span>
                            <a href="/dashboard">Dashboard</a>
                            <button onClick={handleLogout} className="logout-btn">
                                Logout
                            </button>
                        </div>
                    ) : (
                        <div className="auth-links">
                            <a href="/login">Login</a>
                            <a href="/register">Sign Up</a>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Header;
