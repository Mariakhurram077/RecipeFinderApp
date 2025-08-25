import { Image, TouchableOpacity, Text, StyleSheet, Dimensions } from "react-native";

type CategoryComponentProps = {
    name: string;
    imageSource: string;
    onPress:()=>void;
};

//calculating images width according to available space on screen to make layout responsive
const screenWidth = Dimensions.get("window").width;
const numColumns = 2;
const spacing = 20;
const itemWidth = (screenWidth - spacing * (numColumns + 1)) / numColumns;

export function CategoryComponent(props: CategoryComponentProps) {
    return (
        <TouchableOpacity style={style.container} onPress={props.onPress}>
            <Image source={{ uri: props.imageSource }} style={style.categoryImage} />
            <Text style={style.categoryName}>{props.name}</Text>
        </TouchableOpacity>

    );
}

const style = StyleSheet.create({
    container: {
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'lightgrey',
        borderRadius: 12,
        margin: 5
    },
    categoryImage: {
        height: 130,
        width: itemWidth,
        resizeMode: 'contain'
    },
    categoryName: {
        color: 'black',
        fontFamily: 'Poppins-SemiBold',
        fontSize: 15,
        marginBottom: 5
    }
});