import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Category } from './categoryTypes';
import { Meals } from './mealTypes';

export type RootStackParamList = {
    Splash: undefined;
    Categories: undefined;
    Meals: { category: Category };
    Recipes:{meals: Meals };
    Search: undefined;
}

export type SplashProps = NativeStackScreenProps<RootStackParamList, "Splash">;
export type CategoriesProps = NativeStackScreenProps<RootStackParamList, "Categories">;
export type MealsProps = NativeStackScreenProps<RootStackParamList, "Meals">;
export type RecipeProps = NativeStackScreenProps<RootStackParamList, "Recipes">;
export type SearchProps = NativeStackScreenProps<RootStackParamList, "Search">;







