import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Navbar() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    /**
     * 1. Persistence Check
     * Retrieve user session from localStorage on initial component mount.
     */
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    /**
     * 2. Sign-out Logic
     * Clears session data and synchronizes application state.
     */
    const handleLogout = () => {
        localStorage.removeItem('user'); // Clear persistent storage
        setUser(null);
        alert("Logged out successfully!");
        navigate('/'); // Redirect to homepage
        window.location.reload(); // Force refresh to reset global state
    };

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">

                {/* Brand Logo Section */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl">🏎️</span>
                    <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">
                        Car<span className="text-blue-600">Platform</span>
                    </span>
                </Link>

                {/* Primary Navigation Links */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">GALLERY</Link>
                    {/* Conditional Rendering: Show "My Favorites" only if authenticated */}
                    {user && (
                        <Link to="/favorites" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">
                            MY FAVORITES ❤️
                        </Link>
                    )}
                    {/* Role-Based Access: Show "Management" for ADMIN users only */}
                    {user && user.role === 'ADMIN' && (
                        <Link to="/admin" className="text-sm font-bold text-red-500 hover:text-red-700">
                            MANAGEMENT 🛠️
                        </Link>
                    )}
                </div>

                {/* User Authentication Status Area */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-xs text-gray-400 font-bold uppercase">Welcome back</p>
                                <p className="text-sm font-black text-gray-900">{user.username}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="px-5 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold hover:bg-red-50 hover:text-red-500 transition-all"
                            >
                                LOGOUT
                            </button>
                        </div>
                    ) : (
                        <Link
                            to="/login"
                            className="px-6 py-2.5 bg-gray-900 text-white rounded-xl text-sm font-bold hover:bg-blue-600 hover:shadow-lg transition-all"
                        >
                            SIGN IN
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;