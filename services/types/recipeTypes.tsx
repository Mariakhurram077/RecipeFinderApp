export type Recipe = {
    idMeal:string;
    strMeal:string;
    strInstructions: string;
    strMealThumb: string;
    strYoutube: string;
    [key: `strIngredient${number}`]: string | null;
    [key: `strMeasure${number}`]: string | null;
};

export type RecipeResponse = {
    meals: Recipe[];
}