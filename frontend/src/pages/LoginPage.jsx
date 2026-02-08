import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance'; // 确保路径正确

function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. 调用后端 AuthController 的 /login 接口
            const response = await api.post('/auth/login', {
                username: username,
                password: password
            });

            // 2. 登录成功：response.data 包含了 User 对象（带 ID）
            // 将用户信息存入 localStorage 供全局使用
            localStorage.setItem('user', JSON.stringify(response.data));

            console.log('✅ Login Successful:', response.data);

            // 3. 跳转回首页或展厅页
            navigate('/');

            // 强制刷新一下页面，让 Navbar 等组件感知到 localStorage 的变化
            window.location.reload();
        } catch (error) {
            // 拦截器已经处理了部分错误，这里可以做特定 UI 反馈
            console.error('❌ Login Failed:', error);
            alert("Invalid username or password.");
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