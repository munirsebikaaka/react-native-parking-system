import { StyleSheet, Text, View } from "react-native";
import GlobalStyles from "../constants/GlobalStyles";

const ShowOccupiedSlots = ({ occupiedSlots }) => {
  return (
    <View style={styles.occupiedSlots}>
      {occupiedSlots.length === 0 ? (
        <Text style={styles.defaultMsg}>No occupied slots yet!</Text>
      ) : (
        occupiedSlots.map((slot) => (
          <Text style={styles.slotNumber} key={slot.slotNumber}>
            {slot.slotNumber},
          </Text>
        ))
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  occupiedSlots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  defaultMsg: {
    fontSize: 12,
    color: GlobalStyles.colors.danger,
  },

  slotNumber: {
    color: GlobalStyles.colors.danger,
  },
});
export default ShowOccupiedSlots;
