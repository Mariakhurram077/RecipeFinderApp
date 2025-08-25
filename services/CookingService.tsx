import { CategoriesResponse, Category } from "./types/categoryTypes";
import { Meals, MealsResponse } from "./types/mealTypes";
import { Recipe, RecipeResponse } from "./types/recipeTypes";

export async function getCookingCategories(): Promise<Category[]> {
    try {
        const data = await fetch("https://www.themealdb.com/api/json/v1/1/categories.php");

        if (!data.ok) {
            throw new Error("Some Error Occured");
        }

        const categoriesData: CategoriesResponse = await data.json();
        return categoriesData.categories
    }
    catch (error) {
        console.error("Fetch error:", error);
        throw error;
    }

};

export async function getMeals(categoryName: string): Promise<Meals[]> {
    try {
        const data = await fetch("https://www.themealdb.com/api/json/v1/1/filter.php?c=" + categoryName)
        if (!data.ok) {
            throw new Error("Some Error Occured");
        }

        const mealsData: MealsResponse = await data.json();
        return mealsData.meals
    }
    catch (error) {
        console.error("Fetch error:", error);
        throw error;
    }
};

export async function getRecipe(mealId: string): Promise<Recipe[]> {
    try {
        const data = await fetch("https://www.themealdb.com/api/json/v1/1/lookup.php?i=" + mealId)
        if (!data.ok) {
            throw new Error("Some Error Occured");
        }

        const recipeData:RecipeResponse = await data.json();
        return recipeData.meals
    }
    catch (error) {
        console.error("Fetch error:", error);
        throw error;
    }

};

export async function searchRecipe(meal: string): Promise<Recipe[]> {
    try {
        const data = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=" + meal)
        if (!data.ok) {
            throw new Error("Some Error Occured");
        }

        const recipeData:RecipeResponse = await data.json();
        return recipeData.meals
    }
    catch (error) {
        console.error("Fetch error:", error);
        throw error;
    }

};