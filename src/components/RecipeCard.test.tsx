import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import RecipeCard from "./RecipeCard";
import type { Recipe } from "../types/Recipe";

// Sample recipe used for testing the RecipeCard component
const sampleRecipe: Recipe = {
    id: "test-001",
    name: "Test Chicken Curry",
    description: "A delicious chicken curry for testing.",
    category: "Main Course",
    cuisine: "Indian",
    preparationTime: 15,
    cookingTime: 30,
    servings: 4,
    difficulty: "Medium",
    ingredients: ["Chicken", "Onion", "Tomato"],
    instructions: ["Prepare ingredients", "Cook the curry"],
    image: "/images/test-chicken-curry.jpg"
};

describe("RecipeCard component", () => {

    // Test 1: Check whether the recipe name is displayed
    it("displays the recipe name", () => {
        // Arrange
        render(
            <MemoryRouter>
                <RecipeCard recipe={sampleRecipe} />
            </MemoryRouter>
        );

        // Act
        const recipeName = screen.getByRole("heading", {
            name: "Test Chicken Curry"
        });

        // Assert
        expect(recipeName).toBeInTheDocument();
    });

    // Test 2: Check whether the recipe description is displayed
    it("displays the recipe description", () => {
        // Arrange
        render(
            <MemoryRouter>
                <RecipeCard recipe={sampleRecipe} />
            </MemoryRouter>
        );

        // Act
        const recipeDescription = screen.getByText(
            "A delicious chicken curry for testing."
        );

        // Assert
        expect(recipeDescription).toBeInTheDocument();
    });

    // Test 3: Check whether the recipe category and difficulty are displayed
    it("displays the recipe category and difficulty", () => {
        // Arrange
        render(
            <MemoryRouter>
                <RecipeCard recipe={sampleRecipe} />
            </MemoryRouter>
        );

        // Act
        const category = screen.getByText("Main Course");
        const difficulty = screen.getByText("Medium");

        // Assert
        expect(category).toBeInTheDocument();
        expect(difficulty).toBeInTheDocument();
    });

    // Test 4: Check whether preparation and cooking times are displayed
    it("displays the preparation and cooking times", () => {
        // Arrange
        render(
            <MemoryRouter>
                <RecipeCard recipe={sampleRecipe} />
            </MemoryRouter>
        );

        // Act
        const preparationTime = screen.getByText("Prep: 15 mins");
        const cookingTime = screen.getByText("Cook: 30 mins");

        // Assert
        expect(preparationTime).toBeInTheDocument();
        expect(cookingTime).toBeInTheDocument();
    });

    // Test 5: Check whether the recipe image and navigation links are displayed
    it("displays the recipe image and links to its details page", () => {
        // Arrange
        render(
            <MemoryRouter>
                <RecipeCard recipe={sampleRecipe} />
            </MemoryRouter>
        );

        // Act
        const recipeImage = screen.getByRole("img", {
            name: "Test Chicken Curry"
        });

        const imageLink = screen.getByRole("link", {
            name: "View Test Chicken Curry"
        });

        const detailsLink = screen.getByRole("link", {
            name: "View Test Chicken Curry →"
        });

        // Assert
        expect(recipeImage).toBeInTheDocument();
        expect(recipeImage).toHaveAttribute(
            "src",
            "/images/test-chicken-curry.jpg"
        );
        expect(imageLink).toHaveAttribute(
            "href",
            "/recipes/test-001"
        );
        expect(detailsLink).toHaveAttribute(
            "href",
            "/recipes/test-001"
        );
    });
});
