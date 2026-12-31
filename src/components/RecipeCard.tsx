import { Link } from "react-router-dom";
import type { Recipe } from "../types/Recipe";

// Define the expected props for the RecipeCard component
interface RecipeCardProps {
    recipe: Recipe;
}

function RecipeCard({ recipe }: RecipeCardProps) {
    return (
        // Semantic <article> wrapper representing a self-contained recipe preview card
        <article className="recipe-card">
            {/*Clickable thumbnail image linking to the full recipe details page*/}
            <Link
                to={`/recipes/${recipe.id}`}
                className="recipe-card-image-link"
                aria-label={`View ${recipe.name}`} // Improves accessibility for screen readers
            >
                <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="recipe-card-image" />
            </Link>
            
            {/*Container for the recipe's textual content and metadata*/}
            <div className="recipe-card-content">
                {/* Displaying recipe category and difficulty level */}
                <div className="recipe-card-details">
                    <span className="recipe-category">
                        {recipe.category}
                    </span>
                    <span className="recipe-difficulty">
                        {recipe.difficulty}
                    </span>
                </div>

                {/* Recipe title and description */}
                <h2 className="recipe-card-title">
                    {recipe.name}
                </h2>

                {/* Displaying the recipe description */}
                <p className="recipe-card-description">
                    {recipe.description}
                </p>

                {/* Displaying preparation and cooking times */}
                <div className="recipe-card-meta">
                    <span>
                        Prep: {recipe.preparationTime} mins
                    </span>
                    <span>
                        Cook: {recipe.cookingTime} mins
                    </span>
                </div>
                
                {/* Link to view the full recipe details */}
                <Link
                    to={`/recipes/${recipe.id}`}
                    className="recipe-card-link"
                >
                    View {recipe.name} →
                </Link>
            </div>
        </article>
    );
}


export default RecipeCard;