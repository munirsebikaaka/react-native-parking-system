import { Pressable, StyleSheet, View } from "react-native";
import GlobalStyles from "../constants/GlobalStyles";
const Icon = ({ Description, name, onPress }) => {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.container}>
        <Description
          name={name}
          size={30}
          color={GlobalStyles.colors.secondary}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingHorizontal: 10,
  },
});
export default Icon;
