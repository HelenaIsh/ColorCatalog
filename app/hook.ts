import {useEffect, useState} from "react";
import generate from "shortid";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface Color {
    id: string;
    color: string;
}

export const useColors = () => {
    const [colors, setColors] = useState<Color[]>([]);

    const loadColors = async () => {
        const colorData = await AsyncStorage.getItem('@ColorListStore:Colors');
        if (colorData) {
            const colors = JSON.parse(colorData);
            setColors(colors);
        }
    }

    useEffect(() => {
        if (colors.length) return;
        loadColors();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem('@ColorListStore:Colors', JSON.stringify(colors));
    }, [colors])

    const addColor = (newColor: string) => setColors((colors) => [...colors, {id: generate(), color: newColor}]);

    return {colors, addColor}
}