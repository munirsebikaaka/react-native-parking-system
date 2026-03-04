import { registerRootComponent } from "expo";
import App from "./App";
import AuthenticationContextProvider from "./context/AuthContext";

const Root = () => {
  return (
    <AuthenticationContextProvider>
      <App />
    </AuthenticationContextProvider>
  );
};
registerRootComponent(Root);
