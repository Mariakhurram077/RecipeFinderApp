import { Text, StyleSheet, FlatList, View, ActivityIndicator, TouchableOpacity, Image } from "react-native";
import { MealsProps } from "../services/types/navigationTypes";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useEffect, useState } from "react";
import { getMeals } from "../services/CookingService";
import { Meals } from "../services/types/mealTypes";
import { AlertDialog } from "./components/AlertDialog";
import { MealsComponent } from "./components/MealsComponent";
import IMAGES from "../assets";

function MealsScreen({ navigation, route }: MealsProps): React.JSX.Element {
    const categoryName = route.params.category.strCategory;
    const [data, setData] = useState<Meals[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const result = await getMeals(categoryName);
                setData(result);
            }

            catch (error) {
                AlertDialog({
                    title: "ERROR", message: "SOMETHING WENT WRONG", onPress() {
                    },
                })
            }

            finally {
                setLoading(false)
            }

        };
        loadData();
    }, []);
    return (
        <SafeAreaView style={style.container}>
            <Header categoryName={route.params.category.strCategory} onPress={navigation.goBack} />
            {loading ?
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="orange" />
                </View> :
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


        </SafeAreaView>
    );
};

type HeaderProps = {
    categoryName: string;
    onPress: () => void;
};
function Header({ categoryName, onPress }: HeaderProps): React.JSX.Element {
    return (
        <View>
            <TouchableOpacity onPress={onPress}>
                <Image source={IMAGES.leftArrow} style={style.backBtn} />
            </TouchableOpacity>
            <Text style={style.mealHeading}>Trending {categoryName} Meals ❤️</Text>
        </View>);
};

const style = StyleSheet.create({
    container: {
        flex: 1,
        margin: 15
    },
    mealHeading: {
        fontSize: 22,
        fontFamily: "Poppins-Bold",
        marginTop: 10,
        marginBottom: 10

    },
    backBtn: {
        width: 20,
        height: 20
    },
});
export default MealsScreen;