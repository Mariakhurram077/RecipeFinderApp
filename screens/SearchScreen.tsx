import { View, Text, TouchableOpacity, Image, StyleSheet, TextInput, ActivityIndicator, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import IMAGES from "../assets";
import { useState } from "react";
import { SearchProps } from "../services/types/navigationTypes";
import { Recipe } from "../services/types/recipeTypes";
import { searchRecipe } from "../services/CookingService";
import { AlertDialog } from "./components/AlertDialog";
import { MealsComponent } from "./components/MealsComponent";

function SearchScreen({ navigation }: SearchProps): React.JSX.Element {
    const [searchValue, setSearch] = useState<string>("")
    const [data, setData] = useState<Recipe[] | null>(null);
    const [loading, setIsLoading] = useState<boolean>(false);
    const [hasSearched, setHasSearched] = useState<boolean>(false);

    const loadData = async () => {
        try {
            const result = await searchRecipe(searchValue);
            setData(result);
        }
        catch (error) {
            AlertDialog({
                title: "ERROR", message: "SOMETHING WENT WRONG", onPress() {
                },
            });
        }
        finally {
            setIsLoading(false);
            setHasSearched(true);
        }
    };

    return (
        <SafeAreaView style={style.container}>
            <TouchableOpacity onPress={navigation.goBack}>
                <Image source={IMAGES.leftArrow} style={style.backBtn} />
            </TouchableOpacity>
            <Text style={style.headerText}>Search for your favorite Recipe</Text>
            <View style={style.searchView}>
                <TextInput
                    style={style.searchBg}
                    placeholder="Search..."
                    value={searchValue}
                    onChangeText={(value) => setSearch(value)} />
                <TouchableOpacity
                    onPress={() => {
                        if (!searchValue.trim()) {
                            AlertDialog({
                                title: "Empty Search Field", message: "Please add a meal to search for recipe", onPress() {
                                }
                            });;
                            return;
                        }
                        setIsLoading(true);
                        loadData();
                    }}
                    style={style.searchBtn}
                >
                    <Text style={{ color: "white", fontWeight: "bold" }}>Search</Text>
                </TouchableOpacity>
            </View>

            {loading ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="orange" />
            </View> : hasSearched && data === null ? (
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                    <Text style={{ fontSize: 16, color: "grey" }}>No recipes found</Text>
                </View>
            ) :
                <FlatList
                    data={data}
                    renderItem={({ item }) => <MealsComponent name={item.strMeal} imageSource={item.strMealThumb}
                        onPress={() => {
                            navigation.navigate("Recipes", { meals: item })
                        }} />}
                    keyExtractor={(item) => item.idMeal}
                    contentContainerStyle={{
                        paddingBottom: 50,
                    }}
                />
            }
        </SafeAreaView>);
};

const style = StyleSheet.create({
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

    backBtn: {
        width: 20,
        height: 20
    },

    searchBg: {
        flexDirection: 'row',
        backgroundColor: 'white',
        opacity: 0.5,
        padding: 15,
        marginTop: 15,
        marginBottom: 15,
        borderColor: 'lightgrey',
        borderWidth: 1,
        borderRadius: 10,
        flex: 2
    },

    searchBtn: {
        backgroundColor: "orange",
        padding: 15,
        justifyContent: "center",
        borderRadius: 10,
        margin: 10,
    },

    searchView: {
        flexDirection: 'row',
    }
});
export default SearchScreen;