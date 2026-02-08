import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            /**
     * 1. Authentication Handshake
     * Invokes the /auth/login endpoint on the backend with credentials.
     */
            const response = await api.post('/auth/login', {
                username: username,
                password: password
            });

            /**
             * 2. Session Persistence
             * Upon successful authentication, the backend returns the User object (including Role/ID).
             * We persist this data in localStorage for cross-component access.
             */
            localStorage.setItem('user', JSON.stringify(response.data));

            console.log('✅ Authentication Successful:', response.data);

            /**
             * 3. Navigation & State Synchronization
             * Redirects the user to the gallery while forcing a window reload
             * to ensure global components (like the Navbar) detect the new session state.
             */
            navigate('/');
            window.location.reload();

        } catch (error) {
            /**
             * Error Handling:
             * While the interceptor handles global errors, we provide specific 
             * UI feedback for invalid credentials here.
             */
            console.error('❌ Authentication Failed:', error);
            alert("Invalid credentials. Please verify your username and password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white p-10 rounded-4xl shadow-2xl border border-gray-100">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Welcome Back</h2>
                    <p className="text-gray-500 mt-2">Log in to manage your favorites</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 px-1">Username</label>
                        <input
                            type="text"
                            required
                            className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 px-1">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full p-4 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-blue-500 focus:bg-white transition-all"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`w-full py-4 rounded-2xl font-black text-white transition-all shadow-lg 
                            ${loading ? 'bg-gray-400' : 'bg-gray-900 hover:bg-blue-600 hover:scale-[1.02] active:scale-95'}`}
                    >
                        {loading ? 'AUTHENTICATING...' : 'SIGN IN'}
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-400 text-sm">
                        Don't have an account? <span className="text-blue-500 font-bold cursor-pointer hover:underline">Contact Admin</span>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;