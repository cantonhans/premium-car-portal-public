import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import InventoryPage from './pages/InventoryPage';
import AdminPage from './pages/AdminPage';
import CarDetailPage from './pages/CarDetailPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">
        {/* 顶部导航栏 */}
        <nav className="bg-white border-b sticky top-0 z-40">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link to="/" className="text-xl font-black tracking-tighter italic">CAR.PORTAL</Link>
            <div className="flex gap-6 font-bold text-sm">
              <Link to="/" className="text-gray-500 hover:text-blue-600 transition-colors">Public Store</Link>
              <Link to="/admin" className="text-gray-500 hover:text-red-600 transition-colors">Management</Link>
            </div>
          </div>
        </nav>

        {/* 页面路由 */}
        <Routes>
          <Route path="/" element={<InventoryPage />} />
          <Route path="/admin" element={<AdminPage />} />
          {/* 动态路由：:id 会匹配任何 ID，如 /car/1, /car/5 */}
          <Route path="/car/:id" element={<CarDetailPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;