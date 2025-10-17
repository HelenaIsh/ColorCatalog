import {StyleSheet, Text, TouchableHighlight, View} from "react-native";

export function ColorButton({backgroundColor, onPress = () => {}}: {backgroundColor: string, onPress: (color: string) => void}) {
    return (
        <TouchableHighlight style={styles.button} onPress={() => {onPress(backgroundColor)}} underlayColor="orange">
            <View style={styles.row}>
                <View style={[styles.sample, {backgroundColor: backgroundColor}]}/>
                <Text style={styles.buttonText}>
                    {backgroundColor}
                </Text>
            </View>
        </TouchableHighlight>
    )
}

const styles = StyleSheet.create({
    button: {
        margin: 10,
        padding: 10,
        borderWidth: 2,
        borderRadius: 10,
        alignSelf: 'stretch',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
    },
    buttonText: {
        fontSize: 18,
        textAlign: 'center',

    },
    sample: {
        height: 20,
        width: 20,
        borderRadius: 10,
        backgroundColor: "white",
        margin: 5
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',

    }
})