import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Login from "../components/auth/Login";
import GlobalStyles from "../constants/GlobalStyles";
import Icon from "../ui/HeaderIcon";
import { FontAwesome5 } from "@expo/vector-icons";
import SignUp from "../components/auth/SignUp";

const Authentication = () => {
  const Stack = createNativeStackNavigator();
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: GlobalStyles.colors.primary },
          headerTintColor: GlobalStyles.colors.secondary,
          tabBarStyle: { backgroundColor: GlobalStyles.colors.primary },
          tabBarActiveTintColor: GlobalStyles.colors.success,
          tabBarInactiveTintColor: GlobalStyles.colors.secondary,
        }}>
        <Stack.Screen
          name="login"
          component={Login}
          options={{
            title: "Vehicle Parking System",
            headerLeft: () => (
              <Icon Description={FontAwesome5} name={"parking"} />
            ),
          }}
        />

        <Stack.Screen
          name="signUp"
          component={SignUp}
          options={{
            title: "Vehicle Parking System",
            headerLeft: () => (
              <Icon Description={FontAwesome5} name={"parking"} />
            ),
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default Authentication;
