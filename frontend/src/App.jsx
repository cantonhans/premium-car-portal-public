import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import InventoryPage from './pages/InventoryPage';
import AdminPage from './pages/AdminPage';
import CarDetailPage from './pages/CarDetailPage';
import LoginPage from './pages/LoginPage';
import FavoritesPage from './pages/FavoritesPage'; // 预留收藏页
import Navbar from './components/Navbar'; // 引入你的新导航栏
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <div className="pt-4">
          <Routes>
            {/* --- 1. 公开路由：任何人都能访问 --- */}
            <Route path="/" element={<InventoryPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/car/:id" element={<CarDetailPage />} />

            {/* --- 2. 受保护路由：必须登录才能访问 --- */}
            <Route element={<ProtectedRoute />}>
              <Route path="/favorites" element={<FavoritesPage />} />
              {/* 你未来可以把任何“个人中心”相关的页面都放这里 */}
            </Route>
            <Route element={<ProtectedRoute adminOnly={true} />}>
              <Route path="/admin" element={<AdminPage />} />
            </Route>

          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;