import { useEffect } from 'react';
import { useRecipeStore } from "../store/recipeStore";
import { useParams, Link } from "react-router-dom";
import RecipeDetails from "../components/RecipeDetails";

function RecipeDetailsPage() {
    const { id } = useParams();

    const recipes = useRecipeStore((state) => state.recipes);
    const isLoading = useRecipeStore((state) => state.isLoading);
    const error = useRecipeStore((state) => state.error);
    const fetchRecipes = useRecipeStore((state) => state.fetchRecipes);

    const recipe = recipes.find((recipe) => recipe.id === id);

    useEffect(() => {
        if (recipes.length === 0 && !isLoading && !error) {
            fetchRecipes();
        }
    }, [recipes.length, isLoading, error, fetchRecipes]);


    if (isLoading || (recipes.length === 0 && !error)) {
        return (
            <section className="page-section">
                <p>Loading recipe details...</p>
            </section>
        );
    }

    if (error) {
        return (
            <section className="page-section">
                <p role="alert">{error}</p>
            </section>
        );
    }

    if (!recipe) {
        return (
            <section className="page-section">
                <h1>Recipe Not Found</h1>
                <p>Sorry, the recipe you are looking for does not exist.</p>
                <Link to="/recipes">← Back to Recipes</Link>
            </section>
        );
    }

    return (
        <section className="page-section">
            <Link
                to="/recipes"
                className="recipe-details-back-link">← Back to Recipes</Link>
            <RecipeDetails recipe={recipe} />
        </section>
    );
}


export default RecipeDetailsPage;