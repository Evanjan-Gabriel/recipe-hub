export interface Recipe {
    id: string;
    name: string;
    description: string;
    category: string;
    cuisine: string;
    preparationTime: number; // in minutes
    cookingTime: number; // in minutes
    servings: number;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    ingredients: string[];
    instructions: string[];
    image: string; // URL to the recipe image
}