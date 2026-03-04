import { FontAwesome, FontAwesome6 } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import GlobalStyles from "../constants/GlobalStyles";

const ExitVehicleDetails = ({ selectedVehicleData, parkingFee }) => {
  const vehicleType = selectedVehicleData?.vehicleType?.toLowerCase();

  const EntryTime = `${new Date(selectedVehicleData.parkingDate).getHours()}:${new Date(selectedVehicleData.parkingDate).getMinutes()}`;

  const hoursSpent = `${Math.ceil(
    (new Date() - new Date(selectedVehicleData.parkingDate)) / (1000 * 60 * 60),
  )}`;

  const daysSpent = hoursSpent / 24;
  const isSelectedDetailsAvailable =
    vehicleType?.length > 0 && parkingFee?.length > 0;
  return (
    <>
      {isSelectedDetailsAvailable && (
        <View>
          <View style={styles.vehicleItem}>
            {vehicleType === "truck" && (
              <FontAwesome6
                name="truck"
                size={32}
                color={GlobalStyles.colors.primary}
              />
            )}
            {vehicleType === "car" && (
              <FontAwesome
                name="car"
                size={32}
                color={GlobalStyles.colors.primary}
              />
            )}
            {vehicleType === "bike" && (
              <FontAwesome6
                name="motorcycle"
                size={32}
                color={GlobalStyles.colors.primary}
              />
            )}
            <Text style={styles.item}>{selectedVehicleData.licensePlate}</Text>
          </View>

          <View style={styles.vehicleItem}>
            <Text style={styles.description}>Entry Time:</Text>
            <Text style={styles.item}>{EntryTime}</Text>
          </View>

          <View style={styles.vehicleItem}>
            <Text style={styles.description}>Duration:</Text>
            {hoursSpent >= 24 ? (
              <Text style={styles.item}>{daysSpent.toFixed(0)} days</Text>
            ) : (
              <Text style={styles.item}>{hoursSpent} hours</Text>
            )}
          </View>
          <View style={styles.vehicleItem}>
            <Text style={styles.description}>Parking Fee:</Text>
            <Text style={styles.item}>Ushs {parkingFee}</Text>
          </View>
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {},
  vehicleItem: {
    borderBottomWidth: 1,
    borderBottomColor: "#7f8c8d1d",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 8,
    paddingVertical: 15,
  },
  item: {
    fontSize: 13,
    color: GlobalStyles.colors.textPrimary,
    fontWeight: "600",
  },
  description: {
    fontSize: 18,
    fontWeight: "400",
    color: GlobalStyles.colors.textSecondary,
  },
});
export default ExitVehicleDetails;
