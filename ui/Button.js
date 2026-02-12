import { Pressable, StyleSheet, Text, View } from "react-native";

const Button = ({ children, onPress, backColor, IconDesc, iconName }) => {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.mainWrapper, pressed && styles.pressed]}>
      <View style={[styles.container, { backgroundColor: backColor }]}>
        <IconDesc name={iconName} size={34} color="white" />
        <Text style={styles.text}>{children}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  mainWrapper: { width: "100%" },
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 20,
    borderRadius: 8,
  },

  text: { fontSize: 20, fontWeight: "600", color: "white" },
  pressed: { opacity: 0.8 },
});

export default Button;
