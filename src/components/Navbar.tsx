import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <header>
            <nav aria-label="Main Navigation">
                <Link to="/" aria-label="RecipeHub Home">
                    RecipeHub
                </Link>

                <div>
                    <Link to="/">Home</Link>
                    <Link to="/recipes">Explore Recipes</Link>
                    <Link to="/login">Login</Link>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;