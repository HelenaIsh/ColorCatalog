import {
    StyleSheet,
    FlatList
} from "react-native";
import {ColorButton} from "@/app/_components/ColorButton";
import ColorForm from "@/app/_components/ColorForm";
import {useColors} from "@/app/hook";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";
import {RootStackParamList} from "@/app/index";

type ColorListNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    'Home'
>;

export default function ColorList({navigation}: {navigation: ColorListNavigationProp}) {
    const {colors, addColor} = useColors();
    return (
        <>
            <ColorForm onNewColor={addColor} />
            <FlatList
                style={[styles.page]} data={colors}
                renderItem={({item}) => {
                    return (
                        <ColorButton
                            key={item.id}
                            backgroundColor={item.color}
                            onPress={()=> navigation.navigate('Details', { color: item.color })}
                        />
                    )
                }}
            />
        </>

    );
}

const styles = StyleSheet.create({
    page: {
        flex: 1,
        display: "flex",
        backgroundColor: "white",
    },
})
