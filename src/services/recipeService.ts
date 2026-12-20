import type { Recipe } from '../types/Recipe';

// Build the full path to the static JSON file inside the public/data/ folder,
// dynamically accounting for Vite's configured base URL
const RECIPES_URL = `${import.meta.env.BASE_URL}data/recipes.json`;

export async function getRecipes(): Promise<Recipe[]> {
    // Send an asynchronous HTTP GET request to retrieve the JSON file
    const response = await fetch(RECIPES_URL);

    // Check if the HTTP status code is outside the 200-299 success range
    if(!response.ok){
        throw new Error('Failed to load recipes');
    }

    // Parse the response body as JSON and explicitly type it as an array of Recipe objects
    const recipes: Recipe[] = await response.json();

    return recipes;
}