import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GlobalStyles from "../../constants/GlobalStyles";
import AddVehicle from "../../screens/AddVehicle";
import VehicleExit from "../../screens/VehicleExit";
import BottomPages from "./BottomScreens";

const MainNavigation = () => {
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
          name="bottomPages"
          component={BottomPages}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="addVehicle"
          component={AddVehicle}
          options={{ title: "Add Vehicle Page" }}
        />
        <Stack.Screen
          name="vehicleExit"
          component={VehicleExit}
          options={{
            title: " Vehicle Exit Page",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default MainNavigation;
