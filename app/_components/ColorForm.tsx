import {Button, StyleSheet, Text, TextInput, View} from 'react-native'
import {useRef, useState} from "react";

export default function ColorForm({onNewColor}: {onNewColor: (color: string) => void}) {
    const [inputValue, setInputValue] = useState('');
    const input = useRef<TextInput>(null);
    return (
        <View style={styles.container}>
            <TextInput style={styles.txtInput} value={inputValue} onChangeText={setInputValue} placeholder={'enter a color'}/>
            <Button title={'add'} onPress={() => {
                input.current?.blur();
                setInputValue('');
                onNewColor(inputValue);
            }}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    txtInput: {
        flex: 1,
        borderWidth: 2,
        fontSize: 20,
        margin: 5,
        borderRadius: 5,
        padding: 5,
    }
})