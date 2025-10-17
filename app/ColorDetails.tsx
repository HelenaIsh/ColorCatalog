import {
    StyleSheet,
    View, Text
} from "react-native";
import {RootStackParamList} from "@/app/index";
import {RouteProp} from "@react-navigation/core";
import Color from 'color';

type ColorDetailsRouteProp = RouteProp<RootStackParamList, 'Details'>;

export default function ColorDetails({ route}: {route: ColorDetailsRouteProp}) {
    const { color: colorName } = route.params;
    const color = Color(colorName);
    const textColor = { fontSize: 30, color: color.negate().toString()};
    return (
        <View style={[styles.container, {backgroundColor: colorName}]}>
            <Text style={textColor}>{colorName}</Text>
            <Text style={textColor}>{color.rgb().toString()}</Text>
            <Text style={textColor}>{color.luminosity()}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
})
