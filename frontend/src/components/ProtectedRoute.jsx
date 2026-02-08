import { Navigate, Outlet } from 'react-router-dom';

/**
 * 路由守卫组件
 * 如果用户已登录，渲染子路由内容 (Outlet)
 * 如果未登录，重定向到登录页
 */
function ProtectedRoute({ adminOnly = false }) {
    // 从本地存储获取用户信息
    const user = JSON.parse(localStorage.getItem('user'));

    // 如果用户不存在，跳转到登录页
    // replace: true 表示在浏览器历史记录中替换掉当前页面，防止用户点“后退”又回到被拦截的页面
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 如果该页面仅限管理员，但当前用户不是 ADMIN，则跳回首页
    if (adminOnly && user.role !== 'ADMIN') {
        alert("Access Denied: Admins Only");
        return <Navigate to="/" replace />;
    }

    // 如果用户存在，显示子路由（即具体的页面内容）
    return <Outlet />;
}

export default ProtectedRoute;