import { StyleSheet, Text, View } from "react-native";
import GlobalStyles from "../constants/GlobalStyles";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import Button from "../ui/Button";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";
import { useEffect } from "react";
import Loader from "../ui/Loader";

const AttendantDashboard = ({ navigation }) => {
  const {
    slotsDetails,
    allVehicleData,
    setSlotsDetails,
    isFetching,
    errorMessage,
  } = useVehicleDetailsContext();

  const isErrorOccurred = errorMessage.length > 0;

  const updateSlotStatus = () => {
    setSlotsDetails((slots) =>
      slots.map((slot) => {
        const isOccupied = allVehicleData?.some(
          (vehicle) => vehicle.slotNumber === slot.slotNumber,
        );
        return { ...slot, isSlotOccupied: isOccupied };
      }),
    );
  };

  useEffect(() => {
    if (allVehicleData.length > 0) updateSlotStatus();
  }, [allVehicleData]);

  const allSlots = slotsDetails?.length;
  const availableSlots = slotsDetails?.filter(
    (slot) => slot.isSlotOccupied !== true,
  ).length;
  const occupiedSlots = slotsDetails?.filter(
    (slot) => slot.isSlotOccupied === true,
  ).length;

  const navigator = (names) => {
    navigation.navigate(names);
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.slotsContainer}>
        <View style={styles.slotsCell}>
          <Text style={styles.slotsDes}>Total Slots</Text>
          <Text style={[styles.slotItem, styles.item1]}>{allSlots}</Text>
        </View>
        <View style={[styles.slotsCell, styles.availableSlots]}>
          <Text style={styles.slotsDes}>Available Slots</Text>
          <Text style={[styles.slotItem, styles.item2]}>
            {isFetching ? (
              <Loader size={"small"} color={GlobalStyles.colors.secondary} />
            ) : isErrorOccurred ? (
              <MaterialIcons
                name="error"
                size={24}
                color={GlobalStyles.colors.warning}
              />
            ) : (
              availableSlots
            )}
          </Text>
        </View>
        <View style={styles.slotsCell}>
          <Text style={styles.slotsDes}>Occupied Slots</Text>
          <Text style={[styles.slotItem, styles.item3]}>
            {isFetching ? (
              <Loader size={"small"} color={GlobalStyles.colors.secondary} />
            ) : isErrorOccurred ? (
              <MaterialIcons
                name="error"
                size={24}
                color={GlobalStyles.colors.warning}
              />
            ) : (
              occupiedSlots
            )}
          </Text>
        </View>
      </View>

      <View style={styles.navigationBtns}>
        <Button
          onPress={() => navigator("addVehicle")}
          backColor={GlobalStyles.colors.success}
          IconDesc={Ionicons}
          iconName={"add-sharp"}>
          Add Vehicle
        </Button>
        <Button
          onPress={() => navigator("vehicleExit")}
          backColor={GlobalStyles.colors.warning}
          IconDesc={Ionicons}
          iconName={"exit"}>
          Vehicle Exit
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: GlobalStyles.colors.secondary,
    flex: 1,
    paddingTop: 120,
    alignItems: "center",
    gap: 110,
    paddingHorizontal: 20,
  },
  slotsContainer: {
    backgroundColor: GlobalStyles.colors.background,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingVertical: 15,
    borderRadius: 8,
  },
  slotsCell: {
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 15,
  },
  slotsDes: {
    width: "70%",
    textAlign: "center",
    fontSize: 16,
    color: GlobalStyles.colors.textPrimary,
  },
  availableSlots: {
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderLeftColor: "#7f8c8d0b",
    borderRightColor: "#7f8c8d0b",
  },
  slotItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 4,
    fontSize: 15,
    fontWeight: "600",
    color: "white",
  },
  item1: {
    backgroundColor: GlobalStyles.colors.primary,
  },
  item2: {
    backgroundColor: GlobalStyles.colors.success,
  },
  item3: {
    backgroundColor: GlobalStyles.colors.danger,
  },
  navigationBtns: {
    alignItems: "center",
    width: "100%",
    gap: 30,
  },
});

export default AttendantDashboard;
