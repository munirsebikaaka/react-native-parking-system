import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AttendantDashboard from "./screens/AttentantDashboard";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Parking from "./screens/Parking";
import Slots from "./screens/Slots";
import Reports from "./screens/Reports";
import AddVehicle from "./screens/AddVehicle";
import VehicleExit from "./screens/VehicleExit";
import GlobalStyles from "./constants/GlobalStyles";
import {
  AntDesign,
  FontAwesome5,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import Icon from "./ui/HeaderIcon";
import VehicleContextProvider from "./context/VehicleDetailsContext";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function App() {
  const Stack = createNativeStackNavigator();
  const bottomTabs = createBottomTabNavigator();

  const BottomPages = ({ navigation }) => {
    return (
      <bottomTabs.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: GlobalStyles.colors.primary },
          headerTintColor: GlobalStyles.colors.secondary,
          tabBarStyle: { backgroundColor: GlobalStyles.colors.primary },
          tabBarActiveTintColor: GlobalStyles.colors.success,
          tabBarInactiveTintColor: GlobalStyles.colors.secondary,
        }}>
        <bottomTabs.Screen
          name="attendantDashboard"
          component={AttendantDashboard}
          options={{
            title: "Attendant Dashboard",
            tabBarLabel: "Dashboard",
            tabBarIcon: ({ color, size }) => (
              <MaterialIcons
                name="dashboard-customize"
                size={size}
                color={color}
              />
            ),
            headerLeft: () => (
              <Icon Description={MaterialIcons} name={"dashboard-customize"} />
            ),
            headerRight: () => (
              <Icon
                Description={AntDesign}
                name={"plus"}
                onPress={() => navigation.navigate("addVehicle")}
              />
            ),
          }}
        />
        <bottomTabs.Screen
          name="parking"
          component={Parking}
          options={{
            title: "Vehicle Parking",
            tabBarLabel: "Parking",
            tabBarIcon: ({ color, size }) => (
              <FontAwesome5 name="parking" size={size} color={color} />
            ),
            headerLeft: () => (
              <Icon Description={FontAwesome5} name={"parking"} />
            ),
            headerRight: () => (
              <Icon
                Description={AntDesign}
                name={"plus"}
                onPress={() => navigation.navigate("addVehicle")}
              />
            ),
          }}
        />
        <bottomTabs.Screen
          name="slots"
          component={Slots}
          options={{
            title: "Vehicle Slots",
            tabBarLabel: "Slots",
            tabBarIcon: ({ color, size }) => (
              <AntDesign name="car" size={size} color={color} />
            ),
            headerLeft: () => <Icon Description={AntDesign} name={"car"} />,
            headerRight: () => (
              <Icon
                Description={AntDesign}
                name={"plus"}
                onPress={() => navigation.navigate("addVehicle")}
              />
            ),
          }}
        />

        <bottomTabs.Screen
          name="reports"
          component={Reports}
          options={{
            title: "Parking Reports",
            tabBarLabel: "Reports",
            tabBarIcon: ({ color, size }) => (
              <Octicons name="report" size={size} color={color} />
            ),
            headerLeft: () => <Icon Description={Octicons} name={"report"} />,
            headerRight: () => (
              <Icon
                Description={AntDesign}
                name={"plus"}
                onPress={() => navigation.navigate("addVehicle")}
              />
            ),
          }}
        />
      </bottomTabs.Navigator>
    );
  };

  return (
    <VehicleContextProvider>
      <StatusBar style="light" />
      <SafeAreaProvider>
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
      </SafeAreaProvider>
    </VehicleContextProvider>
  );
}
