import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();

    const linkClass = (path) =>
        `px-4 py-2 rounded-lg font-medium transition-colors ${location.pathname === path
            ? 'bg-green-700 text-white'
            : 'text-green-800 hover:bg-green-100'
        }`;

    return (
        <nav className="bg-white shadow-sm border-b border-green-100">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl">🌿</span>
                    <span className="text-xl font-bold text-green-800">EcoTrack AI</span>
                </Link>

                {/* Nav Links */}
                <div className="flex gap-2">
                    <Link to="/" className={linkClass('/')}>Home</Link>
                    <Link to="/calculate" className={linkClass('/calculate')}>Calculate</Link>
                    <Link to="/history" className={linkClass('/history')}>History</Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;