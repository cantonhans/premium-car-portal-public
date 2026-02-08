import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance'; // 1. 引入封装好的 API 实例

function InventoryPage() {
    const [cars, setCars] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState('none');
    const [brands, setBrands] = useState([]);
    const [activeBrand, setActiveBrand] = useState('All');

    // 获取当前登录用户（用于判断收藏状态）
    const [currentUser, setCurrentUser] = useState(() => {
        return JSON.parse(localStorage.getItem('user'));
    });

    const navigate = useNavigate();

    // 封装获取数据的逻辑
    const fetchCars = (url) => {
        api.get(url).then(res => setCars(res.data)); // 使用 api 实例，拦截器会自动处理错误
    };

    // 1. 初始化时加载品牌列表
    useEffect(() => {
        api.get('/cars/brands')
            .then(res => setBrands(['All', ...res.data]));
    }, []);

    // 2. 监听搜索和分类的变化
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            let url = '/cars'; // 基础路径，baseUrl 已经在 api.js 配置了

            if (searchTerm) {
                url = `/cars/search?keyword=${searchTerm}`;
                setActiveBrand('All');
            } else if (activeBrand !== 'All') {
                url = `/cars/filter?brand=${activeBrand}`;
            }

            fetchCars(url);
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, activeBrand]);

    // 3. 处理收藏点击
    const toggleFavorite = async (e, car) => {
        e.stopPropagation(); // 阻止冒泡，防止跳转详情页

        if (!currentUser) {
            alert("Please login to manage favorites!");
            return;
        }

        try {
            // 发送请求
            await api.post(`/cars/${car.id}/favorite/${currentUser.id}`);

            // 乐观更新 UI (不等服务器返回，直接修改本地状态，让体验更丝滑)
            setCars(prevCars => prevCars.map(c => {
                if (c.id === car.id) {
                    const isLiked = c.favoritedBy.some(u => u.id === currentUser.id);
                    let newFavoritedBy;
                    if (isLiked) {
                        // 移除当前用户
                        newFavoritedBy = c.favoritedBy.filter(u => u.id !== currentUser.id);
                    } else {
                        // 添加当前用户 (模拟一个 User 对象)
                        newFavoritedBy = [...c.favoritedBy, { id: currentUser.id }];
                    }
                    return { ...c, favoritedBy: newFavoritedBy };
                }
                return c;
            }));

        } catch (err) {
            console.error("Favorite failed", err);
            // 如果失败，最好在这里回滚状态，或者重新 fetchCars()
        }
    };

    // 排序逻辑
    const sortedCars = [...cars].sort((a, b) => {
        if (sortOrder === 'price-asc') return a.price - b.price;
        if (sortOrder === 'price-desc') return b.price - a.price;
        return 0;
    });

    return (
        <div className="max-w-6xl mx-auto py-10 px-4">
            {/* 页眉 */}
            <header className="text-center mb-10">
                <h1 className="text-4xl font-black text-gray-900 mb-2">Public Gallery</h1>
                <p className="text-gray-500">Browse our premium collection</p>
            </header>

            {/* 搜索与排序 */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                    <input className="w-full p-5 pl-14 bg-white rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-blue-100 transition-all"
                        placeholder="Search cars..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <span className="absolute left-5 top-5 text-2xl">🔍</span>
                </div>
                <select className="md:w-64 p-5 bg-white rounded-2xl shadow-sm outline-none font-bold text-gray-600 appearance-none cursor-pointer hover:bg-gray-50"
                    value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                    <option value="none">Sort by: Default</option>
                    <option value="price-asc">Price: Low to High ↑</option>
                    <option value="price-desc">Price: High to Low ↓</option>
                </select>
            </div>

            {/* 品牌分类 */}
            <div className="flex flex-wrap gap-3 mb-10 justify-center">
                {brands.map(brand => (
                    <button
                        key={brand}
                        onClick={() => {
                            setActiveBrand(brand);
                            setSearchTerm('');
                        }}
                        className={`px-8 py-3 rounded-full text-sm font-black transition-all duration-300 border-2 ${activeBrand === brand
                            ? 'bg-gray-900 text-white border-gray-900 shadow-xl scale-105'
                            : 'bg-white text-gray-400 border-transparent hover:border-gray-200 hover:text-gray-900 shadow-sm'
                            }`}
                    >
                        {brand.toUpperCase()}
                    </button>
                ))}
            </div>

            {/* 列表展示 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedCars.map(car => {
                    // 判断当前用户是否收藏了这辆车
                    const isFavorited = currentUser && car.favoritedBy && car.favoritedBy.some(u => u.id === currentUser.id);

                    return (
                        <div key={car.id}
                            onClick={() => navigate(`/car/${car.id}`)}
                            className="bg-white p-4 rounded-4xl shadow-sm border border-gray-100 group cursor-pointer hover:shadow-2xl transition-all duration-500 relative">

                            {/* --- 新增：收藏按钮 (绝对定位) --- */}
                            <button
                                onClick={(e) => toggleFavorite(e, car)}
                                className={`absolute top-6 right-6 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 
                                    ${isFavorited ? 'bg-red-50 text-red-500 scale-110' : 'bg-white/80 text-gray-300 hover:text-red-400 hover:bg-white'}`}
                            >
                                <span className="text-xl leading-none pt-1">
                                    {isFavorited ? '❤️' : '🤍'}
                                </span>
                            </button>

                            <div className="h-52 w-full overflow-hidden rounded-3xl mb-4 bg-gray-100">
                                <img src={car.imageUrl || 'https://via.placeholder.com/400x300?text=No+Image'}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                            </div>
                            <h2 className="text-xl font-black text-gray-800 uppercase px-2 tracking-tighter">{car.brand}</h2>
                            <p className="text-blue-500 font-bold text-xs uppercase px-2 mb-4 tracking-widest">{car.model}</p>
                            <div className="flex justify-between items-center px-2">
                                <p className="text-2xl font-black text-gray-900">${car.price.toLocaleString()}</p>
                                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-blue-600 font-bold text-sm">VIEW →</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default InventoryPage;