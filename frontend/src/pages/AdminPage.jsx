import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom' // 1. 引入路由跳转

function AdminPage() {
    // 数据状态
    const [cars, setCars] = useState([]);
    const [stats, setStats] = useState({ totalCount: 0, totalValue: 0 });
    const [newCar, setNewCar] = useState({ brand: '', model: '', price: '', imageUrl: '' });
    const [editingCar, setEditingCar] = useState(null);

    // 搜索与排序状态
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState('none');

    // 2. 删除原有的 password 和 isAuthenticated 状态
    // 改为使用 isLoading 来处理检查权限时的短暂空白
    const [isLoading, setIsLoading] = useState(true);

    const navigate = useNavigate();

    // --- 核心权限校验与数据获取 ---
    useEffect(() => {
        // A. 获取本地存储的用户信息（这就是你的令牌）
        const user = JSON.parse(localStorage.getItem('user'));

        // B. 校验逻辑：后端是否给了这个用户 ADMIN 角色？
        if (!user || user.role !== 'ADMIN') {
            alert("⛔ ACCESS DENIED: You do not have permission to view this page.");
            navigate('/'); // 踢回首页
            return;
        }

        // C. 权限通过，开始加载数据
        fetchData();
        setIsLoading(false); // 取消加载状态，显示界面
    }, [navigate]); // 依赖项：页面加载时执行

    // --- 数据获取函数 ---
    const fetchData = async () => {
        try {
            const url = searchTerm
                ? `http://localhost:8080/api/cars/search?keyword=${searchTerm}`
                : 'http://localhost:8080/api/cars';

            const resCars = await axios.get(url);
            const resStats = await axios.get('http://localhost:8080/api/cars/stats');

            setCars(resCars.data);
            setStats(resStats.data);
        } catch (err) { console.error("Data Fetch Error:", err); }
    };

    // 监听搜索输入（防抖）
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            // 只有当不再加载中（即权限校验通过）才搜索
            if (!isLoading) {
                fetchData();
            }
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, isLoading]);

    // 排序逻辑
    const sortedCars = [...cars].sort((a, b) => {
        if (sortOrder === 'price-asc') return a.price - b.price;
        if (sortOrder === 'price-desc') return b.price - a.price;
        return 0;
    });

    // --- 增删改查操作 (保持不变) ---
    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/cars', newCar);
            setNewCar({ brand: '', model: '', price: '', imageUrl: '' });
            fetchData();
        } catch (err) { alert("Add failed"); }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to remove this vehicle from inventory?")) {
            await axios.delete(`http://localhost:8080/api/cars/${id}`);
            fetchData();
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/cars/${editingCar.id}`, editingCar);
            setEditingCar(null);
            fetchData();
        } catch (err) { alert("Update failed"); }
    };

    // --- 3. 如果正在检查权限，显示加载中 ---
    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center font-bold text-gray-400">VERIFYING PERMISSIONS...</div>;
    }

    // --- 视图：管理主界面 (删除了原来的 Lock 界面) ---
    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter">Inventory Control</h1>
                    <div className="flex items-center gap-2 mt-1">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">
                            {/* 显示当前管理员名字 */}
                            ADMIN: {JSON.parse(localStorage.getItem('user'))?.username}
                        </p>
                    </div>
                </div>
                {/* 这里的 Logout 可以直接复用 Navbar，或者单纯只是个返回按钮 */}
                <button onClick={() => navigate('/')} className="px-6 py-2 bg-gray-100 text-gray-500 rounded-full font-black text-xs uppercase hover:bg-black hover:text-white transition-all">
                    Exit Dashboard
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                <div className="bg-gray-900 p-8 rounded-4xl text-white shadow-2xl">
                    <p className="text-[10px] opacity-40 uppercase font-black tracking-widest mb-2">Total Units in Stock</p>
                    <p className="text-6xl font-black tracking-tighter">{stats.totalCount}</p>
                </div>
                <div className="bg-gray-900 p-8 rounded-4xl text-white shadow-2xl border-l-8 border-red-600">
                    <p className="text-[10px] opacity-40 uppercase font-black tracking-widest mb-2">Inventory Asset Value</p>
                    <p className="text-6xl font-black tracking-tighter">${stats.totalValue.toLocaleString()}</p>
                </div>
            </div>

            {/* Add Vehicle Section with Live Preview */}
            <section className="bg-white p-8 rounded-4xl shadow-sm border border-gray-100 mb-12">
                <h2 className="text-sm font-black mb-8 uppercase tracking-[0.2em] text-gray-400">Add New Vehicle</h2>
                <div className="flex flex-col lg:flex-row gap-10">
                    {/* Live Preview Box */}
                    <div className="w-full lg:w-64 h-44 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden shrink-0">
                        {newCar.imageUrl ? (
                            <img src={newCar.imageUrl} alt="Preview" className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = 'https://via.placeholder.com/300x200?text=Invalid+Link' }} />
                        ) : (
                            <div className="text-center opacity-20">
                                <span className="text-5xl block">📸</span>
                                <p className="text-[8px] font-black uppercase mt-2">No Image Link</p>
                            </div>
                        )}
                    </div>

                    <form onSubmit={handleAdd} className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5">
                        <input className="p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold" placeholder="Brand (e.g. Porsche)" value={newCar.brand} onChange={e => setNewCar({ ...newCar, brand: e.target.value })} required />
                        <input className="p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold" placeholder="Model (e.g. 911 GT3)" value={newCar.model} onChange={e => setNewCar({ ...newCar, model: e.target.value })} required />
                        <input className="p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 font-bold" placeholder="Price ($)" type="number" value={newCar.price} onChange={e => setNewCar({ ...newCar, price: e.target.value })} required />
                        <input className="p-4 bg-gray-50 rounded-2xl outline-none border border-transparent focus:border-red-500 text-sm" placeholder="Image URL (Unsplash or direct link)" value={newCar.imageUrl} onChange={e => setNewCar({ ...newCar, imageUrl: e.target.value })} />
                        <button className="md:col-span-2 bg-red-600 text-white font-black py-5 rounded-2xl hover:bg-black transition-all shadow-lg shadow-red-100 uppercase tracking-widest">Register Vehicle</button>
                    </form>
                </div>
            </section>

            {/* Filter & Sort Bar */}
            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="flex-1 relative">
                    <input className="w-full p-5 pl-14 bg-white rounded-2xl shadow-sm outline-none border border-gray-100 focus:ring-4 focus:ring-gray-50"
                        placeholder="Filter by brand or model..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <span className="absolute left-6 top-5 text-xl opacity-20">🔍</span>
                </div>
                <select className="md:w-64 p-5 bg-white rounded-2xl shadow-sm border border-gray-100 outline-none font-black text-gray-500"
                    value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                    <option value="none">SORT: DEFAULT</option>
                    <option value="price-asc">PRICE: LOW-HIGH</option>
                    <option value="price-desc">PRICE: HIGH-LOW</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 border-b border-gray-100">
                        <tr className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                            <th className="p-8">Preview</th>
                            <th className="p-8">Specification</th>
                            <th className="p-8">Price</th>
                            <th className="p-8 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {sortedCars.map(car => (
                            <tr key={car.id} className="group hover:bg-gray-50/50 transition-all">
                                <td className="p-6">
                                    <div className="w-24 h-16 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-sm">
                                        <img src={car.imageUrl || 'https://via.placeholder.com/100'}
                                            className="w-full h-full object-cover group-hover:scale-125 transition-all duration-700" alt="" />
                                    </div>
                                </td>
                                <td className="p-8">
                                    <div className="flex flex-col">
                                        <span className="text-lg font-black text-gray-900 uppercase tracking-tighter">{car.brand}</span>
                                        <span className="text-red-600 font-black text-[10px] uppercase tracking-widest">{car.model}</span>
                                    </div>
                                </td>
                                <td className="p-8">
                                    <span className="font-mono font-black text-xl text-gray-900">${car.price.toLocaleString()}</span>
                                </td>
                                <td className="p-8 text-right space-x-6">
                                    <button onClick={() => setEditingCar(car)} className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-blue-600 transition-colors">Edit</button>
                                    <button onClick={() => handleDelete(car.id)} className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-600 transition-colors">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {sortedCars.length === 0 && (
                    <div className="py-20 text-center text-gray-300 font-black uppercase tracking-[0.3em]">Empty Stock</div>
                )}
            </div>

            {/* Edit Modal */}
            {editingCar && (
                <div className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 z-50">
                    <div className="bg-white p-10 rounded-[48px] w-full max-w-xl shadow-2xl">
                        <h2 className="text-3xl font-black mb-8 tracking-tighter italic uppercase">Update Entry</h2>
                        <div className="flex flex-col md:flex-row gap-8">
                            {/* Modal Preview */}
                            <div className="w-full md:w-48 h-48 bg-gray-100 rounded-3xl overflow-hidden shadow-inner shrink-0">
                                <img src={editingCar.imageUrl} className="w-full h-full object-cover"
                                    onError={(e) => { e.target.src = 'https://via.placeholder.com/200' }} alt="" />
                            </div>
                            <form onSubmit={handleUpdate} className="flex-1 flex flex-col gap-4">
                                <div className="space-y-4">
                                    <input className="w-full p-4 bg-gray-50 rounded-2xl outline-none border focus:border-red-500 font-bold" value={editingCar.brand} onChange={e => setEditingCar({ ...editingCar, brand: e.target.value })} placeholder="Brand" />
                                    <input className="w-full p-4 bg-gray-50 rounded-2xl outline-none border focus:border-red-500 font-bold" value={editingCar.model} onChange={e => setEditingCar({ ...editingCar, model: e.target.value })} placeholder="Model" />
                                    <input className="w-full p-4 bg-gray-50 rounded-2xl outline-none border focus:border-red-500 font-mono font-bold" type="number" value={editingCar.price} onChange={e => setEditingCar({ ...editingCar, price: e.target.value })} placeholder="Price" />
                                    <input className="w-full p-4 bg-gray-50 rounded-2xl outline-none border focus:border-red-500 text-xs" value={editingCar.imageUrl || ''} onChange={e => setEditingCar({ ...editingCar, imageUrl: e.target.value })} placeholder="Image URL" />
                                </div>
                                <div className="flex gap-3 mt-4">
                                    <button type="submit" className="flex-2 bg-red-600 text-white py-5 rounded-3xl font-black shadow-xl hover:bg-black transition-all uppercase tracking-widest">Update Now</button>
                                    <button type="button" onClick={() => setEditingCar(null)} className="flex-1 bg-gray-100 text-gray-500 py-5 rounded-3xl font-black uppercase tracking-widest">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AdminPage;