import { Text, View, StyleSheet } from "react-native";
import { Ingredient } from "../../services/types/ingredientType";

function IngredientComponent(props: Ingredient): React.JSX.Element {
    return (
        <View style={style.container}>
            <Text style={style.itemText}>{props.text}</Text>
            <Text style={style.qtyText}>{props.qty}</Text>
        </View>);
};

const style = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'lightgrey',
        margin: 10,
        padding: 25,
        borderRadius: 15,
        justifyContent:'space-between'
    },
    itemText: {
        fontSize: 16,
        fontFamily: "Poppins-SemiBold",
        color: 'black'
    },
    qtyText: {
        fontSize: 16,
        fontFamily: "Poppins-Regular",
        color: 'grey'
    }
});
export default IngredientComponent;