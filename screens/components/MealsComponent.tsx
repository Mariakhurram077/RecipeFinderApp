import { Image, TouchableOpacity, Text, StyleSheet, Dimensions, View } from "react-native";

type MealsComponentProps = {
    name: string;
    imageSource: string;
    onPress: () => void;
};

//calculating images width according to available space on screen to make layout responsive
const screenWidth = Dimensions.get("window").width;
const numColumns = 1;
const spacing = 16;
const itemWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;

export function MealsComponent(props: MealsComponentProps) {
    return (
        <TouchableOpacity style={style.container} onPress={props.onPress}>
            <Image source={{ uri: props.imageSource }} style={style.mealImage} />
            <Text style={style.mealName}>{props.name}</Text>
        </TouchableOpacity>

    );
}

const style = StyleSheet.create({
    container: {
        alignItems: 'center',
        margin: 5
    },
    mealImage: {
        height: 180,
        width: itemWidth,
        justifyContent: 'center',
        borderWidth: 2,
        borderRadius: 10,
        borderColor: 'lightgrey',
        resizeMode: 'cover',
    },
    mealName: {
        color: 'black',
        fontFamily: 'Poppins-Bold',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 5,
        marginTop: 10
    },
});