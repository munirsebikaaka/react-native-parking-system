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
  const [lisencePlate, setLisencePlat] = useState("");
  const [error, setError] = useState("");
  const [selectedVehicleData, setSelectedVehicleData] = useState({});
  const [parkingFee, setParkingFee] = useState("");

  const { allVehicleData, setAllVehicleData, setSlotsDetails, setTotalAmount } =
    useVehicleDetailsContext();
  const onChangeInputValue = (text) => {
    setLisencePlat(text);
  };

  const updateVehicleAndSlotsData = (selectedVehicle) => {
    setAllVehicleData((vehicleData) =>
      vehicleData.filter(
        (vehicle) => vehicle.lisencePlate !== selectedVehicle.lisencePlate,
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
    if (lisencePlate.length <= 0)
      return setError("Please input lisence plate number");
    if (!Array.isArray(allVehicleData)) return;
    const selectedVehicle = allVehicleData.find(
      (vehicle) => vehicle.lisencePlate === lisencePlate.trim(),
    );
    if (!selectedVehicle) return setError("Unknown lisence plate number");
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

    setLisencePlat("");

    if (selectedVehicle.id) deleteVehicleFromFirebase(selectedVehicle.id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.head}>Parking Check-Out Form</Text>
      <View>
        <Input
          label={"Lisence Plate"}
          textInputConfig={{
            placeholder: "ABC 123W",
            onChangeText: onChangeInputValue,
            value: lisencePlate,
          }}
        />
        <Text style={styles.error}>{error}</Text>
      </View>

      <ExitVehicleDetails
        selectedVehicleData={selectedVehicleData}
        parkingFee={parkingFee}
        lisencePlate={lisencePlate}
      />
      <Button
        onPress={formSubmitHandler}
        backColor={GlobalStyles.colors.warning}
        IconDesc={Entypo}
        iconName={"check"}>
        Comfirm Payments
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
