import { useEffect, useState } from "react";
import type { Recipe } from "../types/Recipe";
import { useNavigate } from 'react-router-dom';
import { useRecipeStore } from '../store/recipeStore';

// Form data excludes the automatically generated recipe ID.
// Difficulty and numeric fields can be empty before the user enters their values.
type RecipeFormData = Omit<
    Recipe,
    "id" | "difficulty" | "preparationTime" | "cookingTime" | "servings"
> & {
    difficulty: Recipe["difficulty"] | "";
    preparationTime: number | "";
    cookingTime: number | "";
    servings: number | "";
};

type RecipeFormErrors = {
    name?: string;
    description?: string;
    category?: string;
    cuisine?: string;
    preparationTime?: string;
    cookingTime?: string;
    servings?: string;
    difficulty?: string;
    ingredients?: string;
    instructions?: string;
    image?: string;
};

function AddRecipePage() {

    const recipes = useRecipeStore((state) => state.recipes);
    const isLoading = useRecipeStore((state) => state.isLoading);
    const error = useRecipeStore((state) => state.error);

    const fetchRecipes = useRecipeStore((state) => state.fetchRecipes);
    const addRecipe = useRecipeStore((state) => state.addRecipe);
    const navigate = useNavigate();

    useEffect(() => {
        if (recipes.length === 0 && !isLoading && !error) {
            fetchRecipes();
        }
    }, [recipes.length, isLoading, error, fetchRecipes]);

    // Stores all the information entered into the recipe form.
    const [formData, setFormData] = useState<RecipeFormData>({
        name: "",
        description: "",
        category: "",
        cuisine: "",
        preparationTime: "",
        cookingTime: "",
        servings: 1,
        difficulty: "",
        ingredients: [""],
        instructions: [""],
        image: ""
    });

    // Stores validation error messages for the recipe form.
    const [errors, setErrors] = useState<RecipeFormErrors>({});

    // Checks the recipe form and collects validation error messages.
    function validateForm(): RecipeFormErrors {
        const newErrors: RecipeFormErrors = {};

        // Validate recipe name.
        if (!formData.name.trim()) {
            newErrors.name = "Recipe name is required.";
        }

        // Validate description.
        if (!formData.description.trim()) {
            newErrors.description = "Description is required.";
        }

        // Validate category.
        if (!formData.category) {
            newErrors.category = "Please select a category.";
        }

        // Validate cuisine.
        if (!formData.cuisine.trim()) {
            newErrors.cuisine = "Cuisine is required.";
        }

        // Validate preparation time.
        if (
            formData.preparationTime === "" ||
            formData.preparationTime < 0
        ) {
            newErrors.preparationTime = "Preparation time must be zero or greater.";
        }

        // Validate cooking time.
        if (
            formData.cookingTime === "" ||
            formData.cookingTime < 0
        ) {
            newErrors.cookingTime = "Cooking time must be zero or greater.";
        }

        // Validate servings.
        if (
            formData.servings === "" ||
            !Number.isInteger(formData.servings) ||
            formData.servings < 1
        ) {
            newErrors.servings = "Servings must be a positive whole number.";
        }

        // Validate difficulty.
        if (!formData.difficulty) {
            newErrors.difficulty = "Please select a difficulty.";
        }

        // Validate ingredients.
        if (!formData.ingredients.some((ingredient) => ingredient.trim())) {
            newErrors.ingredients = "Enter at least one ingredient.";
        }

        // Validate instructions.
        if (!formData.instructions.some((instruction) => instruction.trim())) {
            newErrors.instructions = "Enter at least one instruction.";
        }

        // Validate recipe image.
        const image = formData.image.trim();

        if (!image) {
            newErrors.image = "Recipe image is required.";
        } else if (image.startsWith("/images/")) {
            // Accept local images stored in the public/images directory.
        } else {
            try {
                const imageUrl = new URL(image);

                if (
                    imageUrl.protocol !== "http:" &&
                    imageUrl.protocol !== "https:"
                ) {
                    newErrors.image = "Please provide a valid recipe image.";
                }
            } catch {
                newErrors.image = "Please provide a valid recipe image.";
            }
        }

        return newErrors;
    }

    // Handles recipe form submission and validation.
    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);

        // Stop submission if validation errors exist.
        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        // Prevent submission while recipes are loading.
        if (isLoading) {
            return;
        }

        // Prevent submission if the initial recipes could not be loaded.
        if (error || recipes.length === 0) {
            return;
        }

        // Find the highest existing numeric recipe ID.
        const highestRecipeNumber = recipes.reduce((highestNumber, recipe) => {
            const match = recipe.id.match(/^rec-(\d+)$/);

            if (!match) {
                return highestNumber;
            }

            return Math.max(highestNumber, Number(match[1]));
        }, 0);

        // Generate the next recipe ID.
        const nextRecipeId = `rec-${String(highestRecipeNumber + 1).padStart(3, "0")}`;

        // Create a complete recipe object from the validated form data.
        const newRecipe: Recipe = {
            id: nextRecipeId,
            name: formData.name.trim(),
            description: formData.description.trim(),
            category: formData.category,
            cuisine: formData.cuisine.trim(),
            preparationTime: Number(formData.preparationTime),
            cookingTime: Number(formData.cookingTime),
            servings: Number(formData.servings),
            difficulty: formData.difficulty as Recipe["difficulty"],
            ingredients: formData.ingredients
                .map((ingredient) => ingredient.trim())
                .filter((ingredient) => ingredient !== ""),
            instructions: formData.instructions
                .map((instruction) => instruction.trim())
                .filter((instruction) => instruction !== ""),
            image: formData.image.trim()
        };

        // Add the new recipe to the Zustand store.
        addRecipe(newRecipe);

        // Clear the form after successfully adding the recipe.
        handleClear();

        // Navigate to the newly created recipe's details page.
        navigate(`/recipes/${newRecipe.id}`);
    }

    // Clears all recipe form fields and validation errors.
    function handleClear() {
        setFormData({
            name: "",
            description: "",
            category: "",
            cuisine: "",
            preparationTime: "",
            cookingTime: "",
            servings: 1,
            difficulty: "",
            ingredients: [""],
            instructions: [""],
            image: ""
        });

        setErrors({});
    }

    if (isLoading || (recipes.length === 0 && !error)) {
        return (
            <section className="page-section">
                <p>Loading recipes...</p>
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

    return (
        <section className="page-section">
            <h1>Add a New Recipe</h1>
            <p>Share a delicious recipe with the collection.</p>

            <form noValidate onSubmit={handleSubmit} className="recipe-form">
                {/* Recipe name */}
                <div className="form-group">
                    <label htmlFor="recipe-name">Recipe Name</label>
                    <input
                        id="recipe-name"
                        type="text"
                        value={formData.name}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                name: event.target.value
                            })
                        }
                    />
                    {errors.name && (
                        <p className="form-error">{errors.name}</p>
                    )}
                </div>

                {/* Recipe description */}
                <div className="form-group form-group-full">
                    <label htmlFor="recipe-description">Description</label>
                    <textarea
                        id="recipe-description"
                        value={formData.description}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                description: event.target.value
                            })
                        }
                    />
                    {errors.description && (
                        <p className="form-error">{errors.description}</p>
                    )}
                </div>

                {/* Recipe category */}
                <div className="form-group">
                    <label htmlFor="recipe-category">Category</label>
                    <select
                        id="recipe-category"
                        value={formData.category}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                category: event.target.value
                            })
                        }
                    >
                        <option value="">Select a category</option>
                        <option value="Main Course">Main Course</option>
                        <option value="Side Dish">Side Dish</option>
                        <option value="Breakfast">Breakfast</option>
                        <option value="Dessert">Dessert</option>
                        <option value="Salad">Salad</option>
                        <option value="Soup">Soup</option>
                    </select>

                    {errors.category && (
                        <p className="form-error">{errors.category}</p>
                    )}
                </div>

                {/* Recipe cuisine */}
                <div className="form-group">
                    <label htmlFor="recipe-cuisine">Cuisine</label>
                    <input
                        id="recipe-cuisine"
                        type="text"
                        value={formData.cuisine}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                cuisine: event.target.value
                            })
                        }
                    />
                    {errors.cuisine && (
                        <p className="form-error">{errors.cuisine}</p>
                    )}
                </div>

                {/* Preparation time */}
                <div className="form-group">
                    <label htmlFor="recipe-preparation-time">
                        Preparation Time (minutes)
                    </label>
                    <input
                        id="recipe-preparation-time"
                        type="number"
                        min="0"
                        value={formData.preparationTime}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                preparationTime:
                                    event.target.value === ""
                                        ? ""
                                        : Number(event.target.value)
                            })
                        }
                    />
                    {errors.preparationTime && (
                        <p className="form-error">{errors.preparationTime}</p>
                    )}
                </div>

                {/* Cooking time */}
                <div className="form-group">
                    <label htmlFor="recipe-cooking-time">
                        Cooking Time (minutes)
                    </label>
                    <input
                        id="recipe-cooking-time"
                        type="number"
                        min="0"
                        value={formData.cookingTime}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                cookingTime:
                                    event.target.value === ""
                                        ? ""
                                        : Number(event.target.value)
                            })
                        }
                    />
                    {errors.cookingTime && (
                        <p className="form-error">{errors.cookingTime}</p>
                    )}
                </div>

                {/* Number of servings */}
                <div className="form-group">
                    <label htmlFor="recipe-servings">Servings</label>
                    <input
                        id="recipe-servings"
                        type="number"
                        min="1"
                        step="1"
                        value={formData.servings}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                servings:
                                    event.target.value === ""
                                        ? ""
                                        : Number(event.target.value)
                            })
                        }
                    />
                    {errors.servings && (
                        <p className="form-error">{errors.servings}</p>
                    )}
                </div>

                {/* Recipe difficulty */}
                <div className="form-group">
                    <label htmlFor="recipe-difficulty">Difficulty</label>
                    <select
                        id="recipe-difficulty"
                        value={formData.difficulty}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                difficulty: event.target.value as RecipeFormData["difficulty"]
                            })
                        }
                    >
                        <option value="">Select difficulty</option>
                        <option value="Easy">Easy</option>
                        <option value="Medium">Medium</option>
                        <option value="Hard">Hard</option>
                    </select>
                    {errors.difficulty && (
                        <p className="form-error">{errors.difficulty}</p>
                    )}
                </div>

                {/* Recipe ingredients */}
                <div className="form-group form-group-full">
                    <label>Ingredients</label>

                    <div className="dynamic-field-list">
                        {formData.ingredients.map((ingredient, index) => (
                            <div className="dynamic-field-row" key={index}>
                                <input
                                    type="text"
                                    value={ingredient}
                                    placeholder={`Ingredient ${index + 1}`}
                                    aria-label={`Ingredient ${index + 1}`}
                                    onChange={(event) => {
                                        const updatedIngredients = [...formData.ingredients];

                                        updatedIngredients[index] = event.target.value;

                                        setFormData({
                                            ...formData,
                                            ingredients: updatedIngredients
                                        });
                                    }}
                                />

                                {formData.ingredients.length > 1 && (
                                    <button
                                        type="button"
                                        className="remove-item-button"
                                        onClick={() => {
                                            const updatedIngredients = formData.ingredients.filter(
                                                (_, ingredientIndex) => ingredientIndex !== index
                                            );

                                            setFormData({
                                                ...formData,
                                                ingredients: updatedIngredients
                                            });
                                        }}
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="add-item-button"
                        onClick={() =>
                            setFormData({
                                ...formData,
                                ingredients: [...formData.ingredients, ""]
                            })
                        }
                    >
                        + Add Ingredient
                    </button>

                    {errors.ingredients && (
                        <p className="form-error">{errors.ingredients}</p>
                    )}
                </div>

                {/* Recipe instructions */}
                <div className="form-group form-group-full">
                    <label>Instructions</label>

                    <div className="dynamic-field-list">
                        {formData.instructions.map((instruction, index) => (
                            <div className="dynamic-instruction-row" key={index}>
                                <label htmlFor={`instruction-${index}`}>
                                    Step {index + 1}
                                </label>

                                <div className="dynamic-field-row">
                                    <textarea
                                        id={`instruction-${index}`}
                                        value={instruction}
                                        placeholder={`Describe step ${index + 1}`}
                                        rows={3}
                                        onChange={(event) => {
                                            const updatedInstructions = [...formData.instructions];

                                            updatedInstructions[index] = event.target.value;

                                            setFormData({
                                                ...formData,
                                                instructions: updatedInstructions
                                            });
                                        }}
                                    />

                                    {formData.instructions.length > 1 && (
                                        <button
                                            type="button"
                                            className="remove-item-button"
                                            onClick={() => {
                                                const updatedInstructions = formData.instructions.filter(
                                                    (_, instructionIndex) => instructionIndex !== index
                                                );

                                                setFormData({
                                                    ...formData,
                                                    instructions: updatedInstructions
                                                });
                                            }}
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="add-item-button"
                        onClick={() =>
                            setFormData({
                                ...formData,
                                instructions: [...formData.instructions, ""]
                            })
                        }
                    >
                        + Add Instruction
                    </button>

                    {errors.instructions && (
                        <p className="form-error">{errors.instructions}</p>
                    )}
                </div>

                {/* Recipe image */}
                <div className="form-group form-group-full">
                    <label htmlFor="recipe-image">
                        Image URL
                    </label>

                    <input
                        id="recipe-image"
                        type="text"
                        placeholder="Enter an image URL or local image path"
                        value={formData.image}
                        onChange={(event) =>
                            setFormData({
                                ...formData,
                                image: event.target.value
                            })
                        }
                    />

                    {errors.image && (
                        <p className="form-error">{errors.image}</p>
                    )}
                </div>


                {/* Form action buttons */}
                <div className="form-actions">
                    <button type="submit" className="submit-button">
                        Submit Recipe
                    </button>

                    <button
                        type="button"
                        className="clear-button"
                        onClick={handleClear}
                    >
                        Clear Form
                    </button>
                </div>
            </form>
        </section>
    );
}

export default AddRecipePage;