import { useEffect, useState } from "react";
import { useRecipeStore } from "../store/recipeStore";
import RecipeGrid from "../components/RecipeGrid";


function RecipesPage() {
    const recipes = useRecipeStore((state) => state.recipes);
    const isLoading = useRecipeStore((state) => state.isLoading);
    const error = useRecipeStore((state) => state.error);
    const fetchRecipes = useRecipeStore((state) => state.fetchRecipes);

    // Stores the text entered into the recipe search field
    const [searchRecipeName, setSearchRecipeName] = useState("");

    // Stores the currently selected recipe category
    const [selectedCategory, setSelectedCategory] = useState("All");

    // Stores the currently selected difficulty level
    const [selectedDifficulty, setSelectedDifficulty] = useState("All");

    useEffect(() => {
        if (recipes.length === 0 && !isLoading && !error) {
            fetchRecipes();
        }
    }, [recipes.length, isLoading, error, fetchRecipes]);

    // Filter recipes according to the search term, category and difficulty
    const filteredRecipes = recipes.filter((recipe) => {
        // Check whether the recipe name or description matches the search term
        const matchesSearch =
            recipe.name.toLowerCase().includes(searchRecipeName.toLowerCase()) ||
            recipe.description.toLowerCase().includes(searchRecipeName.toLowerCase());

        // Check whether the recipe belongs to the selected category
        const matchesCategory =
            selectedCategory === "All" ||
            recipe.category === selectedCategory;

        // Check whether the recipe has the selected difficulty level
        const matchesDifficulty =
            selectedDifficulty === "All" ||
            recipe.difficulty === selectedDifficulty;

        // Include the recipe only when all three conditions are satisfied
        return matchesSearch && matchesCategory && matchesDifficulty;
    });

    // Check whether the user has applied any search or filter criteria
    const hasActiveFilters =
        searchRecipeName.trim() !== "" ||
        selectedCategory !== "All" ||
        selectedDifficulty !== "All";

    // Display the number of matching recipes with correct pluralisation
    const resultsMessage =
        `${filteredRecipes.length} ${filteredRecipes.length === 1 ? "recipe" : "recipes"
        } found` +
        (searchRecipeName.trim()
            ? ` for "${searchRecipeName.trim()}"`
            : "");


    return (
        <section className="page-section">
            <h1>Explore Recipes</h1>
            <p>Discover a variety of delicious recipes to try at home.</p>

            {/* Search recipes by name or description */}
            <div className="recipe-filters">
                <div className="recipe-filter-group">
                    <label htmlFor="recipe-search">
                        Search Recipes:
                    </label>

                    <input
                        id="recipe-search"
                        type="text"
                        placeholder="Search by recipe name or description..."
                        value={searchRecipeName}
                        onChange={(event) => setSearchRecipeName(event.target.value)}
                    />
                </div>

                {/* Filter recipes by category */}
                <div className="recipe-filter-group">
                    <label htmlFor="recipe-category">
                        Filter by Category
                    </label>

                    <select
                        id="recipe-category"
                        value={selectedCategory}
                        onChange={(event) => setSelectedCategory(event.target.value)}
                    >
                        <option value="All">All Categories</option>
                        <option value="Main Course">Main Course</option>
                        <option value="Side Dish">Side Dish</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Dessert">Dessert</option>
                        <option value="Salad">Salad</option>
                        <option value="Soup">Soup</option>
                    </select>
                </div>

                {/* Filter recipes by difficulty */}
                <div className="recipe-filter-group">
                    <label htmlFor="recipe-difficulty">
                        Filter by Difficulty
                    </label>

                    <select
                        id="recipe-difficulty"
                        value={selectedDifficulty}
                        onChange={(event) => setSelectedDifficulty(event.target.value)}
                    >
                        <option value="All">All Difficulty Levels</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                </div>

            </div>

            {isLoading && (<p>Loading recipes...</p>)}

            {!isLoading && error && (<p role="alert">{error}</p>)}

            {/*No recipes are available in the collection.*/}
            {!isLoading && !error && recipes.length === 0 && (<p>No recipes are currently available.</p>)}

            {/* Display the number of matching recipes */}
            {!isLoading && !error && recipes.length > 0 && (
                <div
                    className="recipe-results-info"
                    aria-live="polite"
                    aria-atomic="true"
                >
                    <p>{resultsMessage}</p>
                </div>
            )}

            {/* Display a button to clear active search and filters */}
            {!isLoading && !error && hasActiveFilters && (
                <div className="recipe-clear-filters">
                    <button
                        type="button"
                        className="clear-filters-button"
                        onClick={() => {
                            setSearchRecipeName("");
                            setSelectedCategory("All");
                            setSelectedDifficulty("All");
                        }}
                    >
                        Clear Filters
                    </button>
                </div>
            )}

            {/* Recipes exist, but none match their search or filters */}
            {!isLoading && !error && recipes.length > 0 && filteredRecipes.length === 0 && (
                <div className="recipe-no-results">
                    <p>No recipes match your search or selected filters.</p>
                </div>
            )}

            {/*Only matching recipes are displayed*/}
            {!isLoading && !error && filteredRecipes.length > 0 && (<RecipeGrid recipes={filteredRecipes} />)}

        </section>
    );
}

export default RecipesPage;