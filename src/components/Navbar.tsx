import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <header className="site-header">
            <nav className="navbar" aria-label="Main Navigation">
                <Link to="/" className="navbar-brand" aria-label="RecipeHub Home">
                    RecipeHub
                </Link>

                <div className="navbar-links">
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/recipes">Explore Recipes</NavLink>
                    <NavLink to="/login">Login</NavLink>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;