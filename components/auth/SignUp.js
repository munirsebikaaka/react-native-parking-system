import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { FontAwesome5, Foundation } from "@expo/vector-icons";
import { useState } from "react";
import Input from "../../ui/Input";
import Button from "../../ui/Button";
import GlobalStyles from "../../constants/GlobalStyles";
import { postUser } from "../../services/auth/SignUpAuth";
import Loader from "../../ui/Loader";
import { isUserDetailsValid } from "../../services/auth/ValidateUserInputs";

const SignUp = ({ navigation }) => {
  const [inputValues, setInputValues] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onChangeTextHandler = (identifier, value) => {
    setInputValues((inputValues) => {
      return { ...inputValues, [identifier]: value };
    });
  };

  const showHidePasswordHandler = () => {
    setShowPassword((prev) => !prev);
  };

  async function formSubmitHandler() {
    if (isUserDetailsValid(inputValues, setInputValues, setError)) {
      try {
        setIsLoading(true);
        await postUser(inputValues);
        setIsLoading(false);
      } catch (e) {
        console.log("body error", e);
        Alert.alert(
          "Authentication failed",
          "Please check your details and try again.",
        );
      }
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.loginHead}>Sign Up Page</Text>
      <View style={styles.mainInputsCell}>
        <View style={styles.inputCell}>
          <Input
            label={"User Email"}
            textInputConfig={{
              placeholder: "User Email",
              onChangeText: onChangeTextHandler.bind(this, "email"),
              value: inputValues.email,
            }}
          />
          <View style={styles.passwordCell}>
            <Input
              label={"User Password"}
              textInputConfig={{
                placeholder: "User Password",
                onChangeText: onChangeTextHandler.bind(this, "password"),
                value: inputValues.password,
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
          backColor={GlobalStyles.colors.primary}
          IconDesc={Foundation}
          iconName={"clipboard-pencil"}>
          {isLoading ? (
            <Loader size={"small"} color={GlobalStyles.colors.secondary} />
          ) : (
            "Sign Up"
          )}
        </Button>

        <View style={styles.signInCell}>
          <Text style={styles.signInDes}>Already have account!</Text>
          <Pressable onPress={() => navigation.navigate("login")}>
            <Text style={styles.signInText}>Sign In</Text>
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
});
export default SignUp;
