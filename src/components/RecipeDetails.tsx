import type { Recipe } from '../types/Recipe';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useRecipeStore } from '../store/recipeStore';

interface RecipeDetailsProps {
    recipe: Recipe;
}

function RecipeDetails({ recipe }: RecipeDetailsProps) {

    // Get the user's authentication status
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    //Get the delete recipe action from the Recipe Store
    const deleteRecipe = useRecipeStore((state) => state.deleteRecipe);

    //Handle navigation after deleting a recipe
    const navigate = useNavigate();

    //Funtion for handling deletion
    function handleDelete() {

        //Confirmation before deletion
        const confirmed = window.confirm(
            `Are you sure you want to delete "${recipe.name}"?`
        );

        //Stop deletion if user cancels
        if (!confirmed) {
            return;
        }

        //Delete the recipe from the Recipe Store
        deleteRecipe(recipe.id);

        //Redirection
        navigate('/recipes');
    }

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
                    <div className="recipe-details-actions">
                        <Link
                            to={`/recipes/${recipe.id}/edit`}
                            className="recipe-action-button"
                        >
                            Edit Recipe
                        </Link>

                        <button
                            type="button"
                            className="recipe-action-button"
                            onClick={handleDelete}
                        >
                            Delete Recipe
                        </button>
                    </div>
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