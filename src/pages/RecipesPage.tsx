import { useEffect } from "react";
import { useRecipeStore } from "../store/recipeStore";
import RecipeGrid from "../components/RecipeGrid";


function RecipesPage() {
    const recipes = useRecipeStore((state) => state.recipes);
    const isLoading = useRecipeStore((state) => state.isLoading);
    const error = useRecipeStore((state) => state.error);
    const fetchRecipes = useRecipeStore((state) => state.fetchRecipes);

    useEffect(() => {
        fetchRecipes();
    }, [fetchRecipes]);

    return (
        <section className="page-section">
            <h1>Explore Recipes</h1>
            <p>Discover a variety of delicious recipes to try at home.</p>

            {isLoading && (<p>Loading recipes...</p>)}

            {!isLoading && error && (<p role="alert">{error}</p>)}

            {!isLoading && !error && recipes.length === 0 && (<p>No recipes are currently available.</p>)}

            {!isLoading && !error && recipes.length > 0 && (<RecipeGrid recipes={recipes} />)}

        </section>
    );
}

export default RecipesPage;