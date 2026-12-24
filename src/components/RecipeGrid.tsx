import type { Recipe } from '../types/Recipe';
import RecipeCard from './RecipeCard';

interface RecipeGridProps {
    recipes: Recipe[];
}


function RecipeGrid({ recipes }: RecipeGridProps) {
    return (
        <div className="recipe-grid">
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.id}
                    recipe={recipe}
                />
            ))}
        </div>
    );
}

export default RecipeGrid;