import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

function Navbar() {
    // Gets the current authentication status from Zustand
    const isAuthenticated = useAuthStore(
        (state) => state.isAuthenticated
    );

    // Gets the logout action from Zustand
    const logout = useAuthStore((state) => state.logout);

    // Handles navigation after logout
    const navigate = useNavigate();

    // Gets the current page pathname
    const location = useLocation();

    // Logs the user out and redirects to Home
    function handleLogout() {
        logout();
        navigate('/');
    }

    return (
        <header className="site-header">
            <nav className="navbar" aria-label="Main Navigation">
                <Link to="/" className="navbar-brand" aria-label="RecipeHub Home">
                    RecipeHub
                </Link>

                <div className="navbar-links">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/recipes">Explore Recipes</NavLink>
                    <NavLink to="/add-recipe">Add Recipe</NavLink>

                    {isAuthenticated ? (
                        <button
                            type="button"
                            className="navbar-logout-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    ) : (
                        <NavLink
                            to="/login"
                            state={{ from: { pathname: location.pathname}}}
                        >
                            Login
                        </NavLink>
                    )}
                </div>
            </nav>
        </header>
    );
}

export default Navbar;