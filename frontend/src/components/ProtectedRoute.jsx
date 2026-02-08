import { Navigate, Outlet } from 'react-router-dom';

/**
 * Route Guard Component
 * Renders child routes (Outlet) if authenticated; 
 * otherwise redirects to the login page.
 */
function ProtectedRoute({ adminOnly = false }) {
    // Retrieve user session from local storage
    const user = JSON.parse(localStorage.getItem('user'));

    // 1. Unauthenticated access check
    // "replace: true" prevents the user from navigating back to the protected route via the back button.
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 2. Role-based access control (RBAC)
    // Restricts access to ADMIN users if the 'adminOnly' flag is enabled.
    if (adminOnly && user.role !== 'ADMIN') {
        alert("Access Denied: Administrative privileges required.");
        return <Navigate to="/" replace />;
    }

    // 3. Authorized access granted
    // Render the nested route content.
    return <Outlet />;
}

export default ProtectedRoute;