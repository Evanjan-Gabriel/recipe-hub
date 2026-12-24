import type { Recipe } from '../types/Recipe';

interface RecipeDetailsProps {
    recipe: Recipe;
}

function RecipeDetails({ recipe }: RecipeDetailsProps) {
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