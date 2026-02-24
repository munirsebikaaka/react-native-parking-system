import { StatusBar } from "expo-status-bar";
import VehicleContextProvider from "./context/VehicleDetailsContext";
import { SafeAreaProvider } from "react-native-safe-area-context";
import MainNavigation from "./components/appScreens/MainScreens";

export default function App() {
  return (
    <VehicleContextProvider>
      <StatusBar style="light" />
      <SafeAreaProvider>
        <MainNavigation />
      </SafeAreaProvider>
    </VehicleContextProvider>
  );
}
