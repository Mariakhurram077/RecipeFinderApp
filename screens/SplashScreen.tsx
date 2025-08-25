import { View, ImageBackground, StyleSheet, Text, Image, Pressable } from "react-native";
import IMAGES from "../assets";
import React from "react";
import { SplashProps } from "../services/types/navigationTypes";
function SplashScreen({ navigation }: SplashProps): React.JSX.Element {
    return (
        <View style={styles.container}>
            <ImageBackground source={IMAGES.splashImage} style={styles.image}>
            <View style={styles.overlay} />
                <View style={styles.bottomView}>
                    <Text style={styles.topText}>  Let's {"\n"}Cooking</Text>
                    <Text style={styles.bottomText}>Find best recipies for cooking</Text>
                    <Pressable onPress={() => navigation.navigate("Categories")}>
                        <View style={styles.button}>
                            <Text style={styles.buttonText}>Start cooking</Text>
                            <Image source={IMAGES.rightArrow} style={styles.buttonIcon} />
                        </View>
                    </Pressable>
                </View>
            </ImageBackground>

        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject, 
        backgroundColor: "rgba(0,0,0,0.4)", 
      },
    image: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: "center",
        resizeMode: "cover"
    },
    topText: {
        fontSize: 50,
        color: 'white',
        textAlign: 'center',
        fontFamily:"Poppins-Bold"
    },
    bottomText: {
        fontSize: 17,
        color: 'white',
        fontFamily:"Poppins-Regular"
    },
    button: {
        backgroundColor: 'red',
        flexDirection: 'row',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderRadius: 10
    },
    buttonText: {
        color: 'white',
        marginRight: 10,
        fontFamily:"Poppins-SemiBold"

    },
    buttonIcon: {
        width: 20,
        height: 20,
        tintColor: 'white'
    },
    bottomView: {
        marginBottom: 50,
        gap: 20

    }
});

export default SplashScreen;