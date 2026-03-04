import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { AntDesign, FontAwesome5 } from "@expo/vector-icons";
import Input from "../../ui/Input";
import { useState } from "react";
import Button from "../../ui/Button";
import GlobalStyles from "../../constants/GlobalStyles";
import { authenticateUser } from "../../services/auth/LoginAuth";
import { useAuthenticationContext } from "../../context/AuthContext";
import Loader from "../../ui/Loader";

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const { setIsAuthenticated } = useAuthenticationContext();

  const formSubmitHandler = async () => {
    if (!email) {
      setError("Please Input Your Email");
      return;
    }

    if (!password) {
      setError("Please Input your password");
      return;
    }

    const userEmail = email.trim();
    const userPassword = password.trim();

    try {
      setIsAuthenticating(true);
      const data = await authenticateUser(userEmail, userPassword);
      if (data) setIsAuthenticated(true);
      setIsAuthenticating(false);
    } catch (err) {
      console.log(err.response.data);
      setIsAuthenticating(false);
      Alert.alert(
        "Authentication failed",
        "Invalid email or password. Please try again.",
      );
    }
    setError("");
  };

  const showHidePasswordHandler = () => {
    setShowPassword((prev) => !prev);
  };

  if (isAuthenticating) {
    return (
      <View style={styles.loginDefault}>
        <Text style={styles.loginDefaultMsg}>Logging in...</Text>
        <Loader size={"small"} color={GlobalStyles.colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.loginHead}>Login Page</Text>
      <View style={styles.mainInputsCell}>
        <View style={styles.inputCell}>
          <Input
            label={"User Email"}
            textInputConfig={{
              placeholder: "User Email",
              onChangeText: (value) => setEmail(value),
              value: email,
            }}
          />
          <View style={styles.passwordCell}>
            <Input
              label={"User Password"}
              textInputConfig={{
                placeholder: "User Password",
                onChangeText: (value) => setPassword(value),
                value: password,
                secureTextEntry: showPassword ? false : true,
              }}
            />
            <Pressable
              style={styles.passwordBtn}
              onPress={showHidePasswordHandler}>
              {showPassword ? (
                <FontAwesome5
                  name="eye-slash"
                  size={24}
                  color={GlobalStyles.colors.textSecondary}
                />
              ) : (
                <FontAwesome5
                  name="eye"
                  size={24}
                  color={GlobalStyles.colors.textSecondary}
                />
              )}
            </Pressable>
          </View>
        </View>
        <Text style={styles.error}>{error}</Text>
      </View>
      <View style={styles.btnsCell}>
        <Button
          onPress={formSubmitHandler}
          backColor={GlobalStyles.colors.success}
          IconDesc={AntDesign}
          iconName={"login"}>
          Sign In
        </Button>
        <View style={styles.signInCell}>
          <Text style={styles.signInDes}>Already have account!</Text>
          <Pressable onPress={() => navigation.navigate("signUp")}>
            <Text style={styles.signInText}>Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.secondary,
    paddingHorizontal: 20,
    gap: 50,
    paddingTop: 20,
  },
  loginHead: {
    fontSize: 26,
    fontWeight: "600",
    color: GlobalStyles.colors.textPrimary,
    textAlign: "center",
  },
  mainInputsCell: {
    gap: 3,
  },
  inputCell: {
    gap: 28,
  },

  btnsCell: {
    gap: 28,
  },
  error: {
    color: GlobalStyles.colors.danger,
    fontSize: 13,
    fontWeight: "600",
  },

  signInCell: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  signInDes: {
    fontSize: 15,
    fontWeight: "400",
    color: GlobalStyles.colors.textSecondary,
  },
  signInText: {
    fontSize: 16,
    fontWeight: "600",
    color: GlobalStyles.colors.primary,
  },
  passwordCell: {
    position: "relative",
  },
  passwordBtn: {
    position: "absolute",
    bottom: "17%",
    right: "5%",
  },
  loginDefault: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 5,
    backgroundColor: GlobalStyles.colors.secondary,
  },

  loginDefaultMsg: {
    fontSize: 18,
    fontWeight: "bold",
    color: GlobalStyles.colors.textPrimary,
  },
});
export default Login;
