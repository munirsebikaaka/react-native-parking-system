import { StyleSheet, Text, TextInput, View } from "react-native";
import GlobalStyles from "../constants/GlobalStyles";

const Input = ({ label, textInputConfig }) => {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...textInputConfig} style={styles.input} />
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    marginBottom: 10,
    color: GlobalStyles.colors.textPrimary,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderColor: GlobalStyles.colors.borderColor,
    borderRadius: 8,
    paddingLeft: 8,
    color: GlobalStyles.colors.textSecondary,
    fontSize: 16,
    paddingVertical: 15,
  },
});
export default Input;
