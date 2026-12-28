import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

function ProtectedRoute() {
    // Gets the current authentication status from Zustand
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );

    // Gets the current location
    const location = useLocation();

    // Redirects unauthenticated users to the login page
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Allows authenticated users to access the protected page
    return <Outlet />;
}

export default ProtectedRoute;
