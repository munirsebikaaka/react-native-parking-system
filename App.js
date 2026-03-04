import { StatusBar } from "expo-status-bar";
import VehicleContextProvider from "./context/VehicleDetailsContext";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Authentication from "./screens/Auth";
import { useAuthenticationContext } from "./context/AuthContext";
import MainNavigation from "./components/appScreens/MainScreens";

export default function App() {
  const { isAuthenticated } = useAuthenticationContext();
  return (
    <VehicleContextProvider>
      <StatusBar style="light" />
      <SafeAreaProvider>
        {isAuthenticated && <MainNavigation />}
        {!isAuthenticated && <Authentication />}
      </SafeAreaProvider>
    </VehicleContextProvider>
  );
}
