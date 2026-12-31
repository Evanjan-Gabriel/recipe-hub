import { create } from 'zustand';
import type { Recipe } from '../types/Recipe';
import { getRecipes } from '../services/recipeService';

interface RecipeState {
    // Array containing all fetched recipe objects
    recipes: Recipe[];

    // Indicates whether a recipe fetch request is currently in progress
    isLoading: boolean;

    // Stores an error message if fetching fails, or null when there is no error
    error: string | null;

    // Asynchronous action that retrieves recipes and updates the store state
    fetchRecipes: () => Promise<void>;

    // Action that adds a new recipe to the store
    addRecipe: (recipe: Recipe) => void;

    // Action that updates an existing recipe in the store
    updateRecipe: (recipe: Recipe) => void;

    // Action that deletes an existing recipe from the store
    deleteRecipe: (id: string) => void;
}

export const useRecipeStore = create<RecipeState>((set) => ({
    // Initial default state before any data is fetched
    recipes: [],
    isLoading: false,
    error: null,

    // Action to fetch recipes from the service layer
    fetchRecipes: async () => {

        // Start loading and clear any previous error messages
        set({ isLoading: true, error: null });

        try {
            // Await the recipe list from the service
            const recipes = await getRecipes();

            // Save the fetched recipes into the store and stop loading
            set({
                recipes: recipes,
                isLoading: false
            });
        } catch (error) {
            // If an error occurs, extract a readable message and stop loading
            set({
                error: error instanceof Error
                    ? error.message
                    : 'Something went wrong.',
                isLoading: false
            });
        }
    },

    // Action to add a new recipe to the existing collection
    addRecipe: (recipe) => {
        set((state) => ({
            recipes: [...state.recipes, recipe]
        }));
    },

    // Action to update an existing recipe in the collection
    updateRecipe: (updatedRecipe) => {
        set((state) => ({
            recipes: state.recipes.map((recipe) =>
                recipe.id === updatedRecipe.id ? updatedRecipe : recipe
            )
        }));
    },

    //Action to delete an exicting recipe from the collection
    deleteRecipe: (id) => {
        set((state) => ({
            recipes: state.recipes.filter((recipe) => recipe.id !== id)
        }));
    }
}));
