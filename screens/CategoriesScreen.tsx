import React, { useEffect, useState } from "react";
import { View, StyleSheet, Image, FlatList, ActivityIndicator, Pressable } from "react-native";
import { CategoriesProps } from "../services/types/navigationTypes";
import { Text } from "@react-navigation/elements";
import IMAGES from "../assets";
import { getCookingCategories } from "../services/CookingService";
import { CategoryComponent } from "./components/CategoryComponent";
import { SafeAreaView } from "react-native-safe-area-context";
import { AlertDialog } from "./components/AlertDialog";
import { Category } from "../services/types/categoryTypes";

function CategoriesScreen({ navigation }: CategoriesProps): React.JSX.Element {
    const [data, setData] = useState<Category[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await getCookingCategories();
                setData(data);
            }
            catch (error) {
                AlertDialog({
                    title: "ERROR", message: "SOMETHING WENT WRONG", onPress() {
                    },
                })
            }
            finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);
    return (
        <SafeAreaView style={style.container}>
            <Text style={style.headerText}>
                Find best recipes {"\n"}for cooking
            </Text>
            <Pressable style={style.searchBg} onPress={()=> navigation.navigate("Search")}>
                <Image source={IMAGES.search} style={style.searchIcon} />
                <Text style={style.searchText}>Search recipes</Text>
            </Pressable>
            <Text style={style.categoriesText}>Popular categories 🔥🔥🔥</Text>
            {loading ?
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="orange" />
                </View> : <FlatList data={data}
                    renderItem={({ item }) => <CategoryComponent name={item.strCategory} imageSource={item.strCategoryThumb}
                        onPress={() => { navigation.navigate('Meals', { category: item }) }}
                    />}
                    keyExtractor={(item) => item.idCategory}
                    numColumns={2}
                    contentContainerStyle={{
                        paddingBottom: 50,
                    }}
                />}
        </SafeAreaView>
    );
}
const style = StyleSheet.create({
    container: {
        flex: 1,
        marginLeft: 15
        },

    headerText: {
        color: 'black',
        fontSize: 25,
        fontFamily: 'Poppins-SemiBold',
    },

    searchIcon: {
        width: 20,
        height: 20
    },

    searchText: {
        color: 'grey',
        marginLeft: 10
    },

    searchBg: {
        flexDirection: 'row',
        backgroundColor: 'white',
        opacity: 0.5,
        padding: 10,
        marginEnd: 15,
        marginTop: 15,
        borderColor: 'lightgrey',
        borderWidth: 1,
        borderRadius: 10,
    },

    categoriesText: {
        color: 'black',
        fontSize: 20,
        fontFamily: 'Poppins-SemiBold',
        marginTop: 15,
        marginBottom: 8
    }
});
export default CategoriesScreen;