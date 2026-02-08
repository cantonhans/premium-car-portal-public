import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

function Navbar() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    // 初始加载时从 localStorage 获取用户信息
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    // 注销逻辑
    const handleLogout = () => {
        localStorage.removeItem('user'); // 清除缓存
        setUser(null);
        alert("Logged out successfully!");
        navigate('/'); // 跳回首页
        window.location.reload(); // 刷新以同步状态
    };

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
            <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">

                {/* 1. Logo 区域 */}
                <Link to="/" className="flex items-center gap-2">
                    <span className="text-2xl">🏎️</span>
                    <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">
                        Car<span className="text-blue-600">Platform</span>
                    </span>
                </Link>

                {/* 2. 中间导航链接 */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">GALLERY</Link>
                    {/* 只有登录后才显示“我的收藏” */}
                    {user && (
                        <Link to="/favorites" className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors">
                            MY FAVORITES ❤️
                        </Link>
                    )}
                    {/* 只有管理员才显示 Management */}
                    {user && user.role === 'ADMIN' && (
                        <Link to="/admin" className="text-sm font-bold text-red-500 hover:text-red-700">
                            MANAGEMENT 🛠️
                        </Link>
                    )}
                </div>

                {/* 3. 用户状态区域 */}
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