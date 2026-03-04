import { createContext, useContext, useState } from "react";

const AuthenticationContext = createContext();
export const useAuthenticationContext = () => useContext(AuthenticationContext);
const AuthenticationContextProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  return (
    <AuthenticationContext.Provider
      value={{ isAuthenticated, setIsAuthenticated }}>
      {children}
    </AuthenticationContext.Provider>
  );
};
export default AuthenticationContextProvider;
