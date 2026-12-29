import type { Recipe } from '../types/Recipe';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface RecipeDetailsProps {
    recipe: Recipe;
}

function RecipeDetails({ recipe }: RecipeDetailsProps) {

    // Get the user's authentication status
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    return (
        <article className="recipe-details">
            <img
                src={recipe.image}
                alt={recipe.name}
                className="recipe-details-image"
            />
            <div className="recipe-details-content">
                <span className="recipe-category">
                    {recipe.category}
                </span>
                <h1>{recipe.name}</h1>
                <p>{recipe.description}</p>

                {isAuthenticated && (
                    <Link
                        to={`/recipes/${recipe.id}/edit`}
                        className="submit-button"
                    >
                        Edit Recipe
                    </Link>
                )}

                <div className="recipe-details-meta">
                    <span>Cuisine: {recipe.cuisine}</span>
                    <span>Preparation: {recipe.preparationTime} mins</span>
                    <span>Cooking: {recipe.cookingTime} mins</span>
                    <span>Servings: {recipe.servings}</span>
                    <span>Difficulty: {recipe.difficulty}</span>
                </div>

                <section className="recipe-details-section">
                    <h2>Ingredients</h2>
                    <ul>
                        {recipe.ingredients.map((ingredient, index) => (
                            <li key={index}>{ingredient}</li>
                        ))}
                    </ul>
                </section>

                <section className="recipe-details-section">
                    <h2>Instructions</h2>

                    <ol>
                        {recipe.instructions.map((instruction, index) => (
                            <li key={index}>{instruction}</li>
                        ))}
                    </ol>
                </section>
            </div>
        </article>
    )
}

export default RecipeDetails;