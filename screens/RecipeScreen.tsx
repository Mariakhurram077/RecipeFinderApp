import { Text, Image, ImageBackground, TouchableOpacity, StyleSheet, Linking, Dimensions, View, FlatList, ActivityIndicator } from "react-native";
import { RecipeProps } from "../services/types/navigationTypes";
import { SafeAreaView } from "react-native-safe-area-context";
import IMAGES from "../assets";
import { useEffect, useState } from "react";
import { getRecipe } from "../services/CookingService";
import { Recipe } from "../services/types/recipeTypes";
import { Ingredient } from "../services/types/ingredientType";
import IngredientComponent from "./components/IngredientComponent";
import { AlertDialog } from "./components/AlertDialog";

const screenWidth = Dimensions.get("window").width;
const numColumns = 1;
const spacing = 16;
const itemWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;

function RecipeScreen({ navigation, route }: RecipeProps): React.JSX.Element {
    const [data, setData] = useState<Recipe | null>(null);
    const [loading, setIsLoading] = useState<boolean>(true);
    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await getRecipe(route.params.meals.idMeal);
                setData(result[0]);
            }
            catch (error) {
                AlertDialog({
                    title: "ERROR", message: "SOMETHING WENT WRONG", onPress() {
                    },
                });
            }
            finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    const ingredients: Ingredient[] = data
        ? Array.from({ length: 20 }, (_, i) => {
            const ing = data[`strIngredient${i + 1}` as keyof Recipe];
            const measure = data[`strMeasure${i + 1}` as keyof Recipe];
            if (ing && ing.trim() !== "") {
                return {
                    id: String(i + 1),
                    qty: `${measure ?? ""}`,
                    text: `${ing}`,
                };
            }
            return null;
        }).filter((item): item is Ingredient => item !== null)
        : [];

    return (
        <SafeAreaView style={style.container}>
            <TouchableOpacity onPress={navigation.goBack}>
                <Image source={IMAGES.leftArrow} style={style.backBtn} />
            </TouchableOpacity>

            <Text style={style.headerText}>How to make {route.params.meals.strMeal}</Text>

            {loading ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="orange" />
            </View> :
                <>
                    <TouchableOpacity onPress={() => {
                        if (data?.strYoutube) {
                            Linking.openURL(data.strYoutube);
                        }
                    }}>
                        <ImageBackground source={{ uri: data?.strMealThumb }} style={style.thumbNail}>
                            <View style={style.overlay} />
                            <Image source={IMAGES.playBtn} style={style.playBtn} />
                        </ImageBackground>
                    </TouchableOpacity>
                    <View style={style.bottomHeaderContainer}>
                        <Text style={style.ingredientsText}>Ingredients</Text>
                        <Text style={{ fontSize: 16, color: 'grey', marginEnd: 10 }}>{ingredients.length} items</Text>
                    </View>

                    <FlatList data={ingredients}
                        renderItem={({ item }) => <IngredientComponent id={item.id} qty={item.qty} text={item.text} />}
                        keyExtractor={(item) => item.id}
                    />
                </>
            }

        </SafeAreaView>
    );
};
const style = StyleSheet.create({
    backBtn: {
        width: 20,
        height: 20
    },
    container: {
        flex: 1,
        margin: 15
    },
    headerText: {
        color: 'black',
        fontSize: 25,
        fontFamily: 'Poppins-SemiBold',
        marginTop: 15
    },
    thumbNail: {
        height: 200,
        width: itemWidth,
        borderWidth: 1,
        borderColor: 'white',
        borderRadius: 20,
        overflow: 'hidden',
        marginTop: 10,
        justifyContent: 'center',
        alignItems: 'center'
    },
    playBtn: {
        width: 50,
        height: 50
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.3)",
    },
    ingredientsText: {
        fontSize: 20,
        fontFamily: 'Poppins-SemiBold',
        color: 'black',
        marginTop: 15,
        marginBottom: 10
    },
    bottomHeaderContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    }
});
export default RecipeScreen;