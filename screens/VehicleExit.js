import { StyleSheet, Text, View } from "react-native";
import Input from "../ui/Input";
import { useState } from "react";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";
import { countMoneyPaidHandler } from "../services/calculateParkingMoney";
import Button from "../ui/Button";
import { Entypo } from "@expo/vector-icons";
import GlobalStyles from "../constants/GlobalStyles";
import ExitVehicleDetails from "../components/ExitVehicleDetails";
import deleteVehicleFromFirebase from "../services/dataFetch";

const VehicleExit = () => {
  const [licensePlate, setLicensePlate] = useState("");
  const [error, setError] = useState("");
  const [selectedVehicleData, setSelectedVehicleData] = useState({});
  const [parkingFee, setParkingFee] = useState("");

  const { allVehicleData, setAllVehicleData, setSlotsDetails, setTotalAmount } =
    useVehicleDetailsContext();
  const onChangeInputValue = (text) => {
    setLicensePlate(text);
  };

  const updateVehicleAndSlotsData = (selectedVehicle) => {
    setAllVehicleData((vehicleData) =>
      vehicleData.filter(
        (vehicle) => vehicle.licensePlate !== selectedVehicle.licensePlate,
      ),
    );

    setSlotsDetails((slots) =>
      slots.map((slot) =>
        slot.slotNumber === selectedVehicle.slotNumber
          ? { ...slot, isSlotOccupied: false }
          : slot,
      ),
    );
  };

  const formSubmitHandler = () => {
    if (licensePlate.length <= 0)
      return setError("Please input license plate number");
    if (!Array.isArray(allVehicleData)) return;
    const selectedVehicle = allVehicleData.find(
      (vehicle) => vehicle.licensePlate === licensePlate.trim(),
    );
    if (!selectedVehicle) return setError("Unknown license plate number");
    setSelectedVehicleData(selectedVehicle);

    const vehicleType = selectedVehicle.vehicleType?.trim().toLowerCase();
    if (vehicleType === "car") {
      countMoneyPaidHandler(
        1000,
        2000,
        selectedVehicle.parkingDate,
        setParkingFee,
        setTotalAmount,
      );
      updateVehicleAndSlotsData(selectedVehicle);
    } else if (vehicleType === "truck") {
      countMoneyPaidHandler(
        2000,
        3000,
        selectedVehicle.parkingDate,
        setParkingFee,
        setTotalAmount,
      );
      updateVehicleAndSlotsData(selectedVehicle);
    } else if (vehicleType === "bike") {
      countMoneyPaidHandler(
        500,
        1000,
        selectedVehicle.parkingDate,
        setParkingFee,
        setTotalAmount,
      );
      updateVehicleAndSlotsData(selectedVehicle);
    }

    setLicensePlate("");

    if (selectedVehicle.id) deleteVehicleFromFirebase(selectedVehicle.id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.head}>Parking Check-Out Form</Text>
      <View>
        <Input
          label={"License  Plate"}
          textInputConfig={{
            placeholder: "ABC 123W",
            onChangeText: onChangeInputValue,
            value: licensePlate,
          }}
        />
        <Text style={styles.error}>{error}</Text>
      </View>

      <ExitVehicleDetails
        selectedVehicleData={selectedVehicleData}
        parkingFee={parkingFee}
        licensePlate={licensePlate}
      />
      <Button
        onPress={formSubmitHandler}
        backColor={GlobalStyles.colors.warning}
        IconDesc={Entypo}
        iconName={"check"}>
        Confirm Payments
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.secondary,
    paddingHorizontal: 20,
    gap: 40,
  },

  head: {
    fontSize: 24,
    textAlign: "center",
    color: GlobalStyles.colors.textPrimary,
    fontWeight: "600",
    paddingTop: 20,
  },

  error: {
    color: GlobalStyles.colors.danger,
    fontSize: 12,
    paddingLeft: 10,
    paddingTop: 5,
  },
});

export default VehicleExit;
