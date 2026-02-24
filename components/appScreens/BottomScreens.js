import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  AntDesign,
  FontAwesome5,
  MaterialIcons,
  Octicons,
} from "@expo/vector-icons";
import AttendantDashboard from "../../screens/AttentantDashboard";
import Parking from "../../screens/Parking";
import Reports from "../../screens/Reports";
import Slots from "../../screens/Slots";
import GlobalStyles from "../../constants/GlobalStyles";
import Icon from "../../ui/HeaderIcon";

const BottomPages = ({ navigation }) => {
  const bottomTabs = createBottomTabNavigator();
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

export default BottomPages;
