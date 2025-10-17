import {createNativeStackNavigator} from "@react-navigation/native-stack";
import ColorDetails from "@/app/ColorDetails";
import ColorList from "@/app/ColorList";

export type RootStackParamList = {
    Home: undefined;
    Details: { color: string }
};

export default function Index() {
    const {Navigator, Screen } = createNativeStackNavigator();

    return (
          <Navigator>
              <Screen name='Home' options={{title: 'Color List'}} component={ColorList}/>
              <Screen name='Details' component={ColorDetails}/>
          </Navigator>
    )
}

