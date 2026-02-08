import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import InventoryPage from './pages/InventoryPage';
import AdminPage from './pages/AdminPage';
import CarDetailPage from './pages/CarDetailPage';
import LoginPage from './pages/LoginPage';
import FavoritesPage from './pages/FavoritesPage';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <div className="pt-4">
          <Routes>
            {/* --- 1. Public Routes: Accessible to all visitors --- */}
            <Route path="/" element={<InventoryPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/car/:id" element={<CarDetailPage />} />

            {/* --- 2. Protected Routes: Authentication Required --- */}
            {/* Routes nested within <ProtectedRoute /> are guarded. 
                They require a valid user session to be rendered.
            */}
            <Route element={<ProtectedRoute />}>
              <Route path="/favorites" element={<FavoritesPage />} />
              {/* Future scalability: Add user profile or order history routes here */}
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