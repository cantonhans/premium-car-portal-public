import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function InventoryPage() {
    const [cars, setCars] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOrder, setSortOrder] = useState('none');
    const navigate = useNavigate(); const [brands, setBrands] = useState([]); // 存储从后端拿到的品牌列表
    const [activeBrand, setActiveBrand] = useState('All'); // 当前选中的分类

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            const url = searchTerm
                ? `http://localhost:8080/api/cars/search?keyword=${searchTerm}`
                : 'http://localhost:8080/api/cars';
            axios.get(url).then(res => setCars(res.data));
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    // 1. 初始化时加载品牌列表
    useEffect(() => {
        axios.get('http://localhost:8080/api/cars/brands')
            .then(res => setBrands(['All', ...res.data]));
    }, []);

    // 2. 监听搜索和分类的变化
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            let url = 'http://localhost:8080/api/cars';

            if (searchTerm) {
                // 如果有搜索词，优先走搜索
                url = `http://localhost:8080/api/cars/search?keyword=${searchTerm}`;
                setActiveBrand('All'); // 搜索时重置分类高亮
            } else if (activeBrand !== 'All') {
                // 如果选中了特定品牌
                url = `http://localhost:8080/api/cars/filter?brand=${activeBrand}`;
            }

            axios.get(url).then(res => setCars(res.data));
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, activeBrand]);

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

            {/* 1. 搜索与排序 */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                    <input className="w-full p-5 pl-14 bg-white rounded-2xl shadow-sm outline-none focus:ring-4 focus:ring-blue-100"
                        placeholder="Search cars..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    <span className="absolute left-5 top-5 text-2xl">🔍</span>
                </div>
                <select className="md:w-64 p-5 bg-white rounded-2xl shadow-sm outline-none font-bold text-gray-600 appearance-none cursor-pointer"
                    value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                    <option value="none">Sort by: Default</option>
                    <option value="price-asc">Price: Low to High ↑</option>
                    <option value="price-desc">Price: High to Low ↓</option>
                </select>
            </div>

            {/* 2. 品牌分类 (新融入) */}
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

            {/* 3. 列表展示 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sortedCars.map(car => (
                    <div key={car.id}
                        onClick={() => navigate(`/car/${car.id}`)}
                        className="bg-white p-4 rounded-4xl shadow-sm border border-gray-100 group cursor-pointer hover:shadow-2xl transition-all duration-500">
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
                ))}
            </div>
        </div>
    );
}

export default InventoryPage;