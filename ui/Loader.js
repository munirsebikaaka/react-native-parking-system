import { ActivityIndicator, View } from "react-native";

const Loader = ({ size, color }) => {
  return (
    <View>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

export default Loader;
