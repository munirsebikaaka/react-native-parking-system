import { StyleSheet, Text, View } from "react-native";
import Input from "../ui/Input";
import { useState } from "react";
import GlobalStyles from "../constants/GlobalStyles";
import { MaterialIcons } from "@expo/vector-icons";
import Button from "../ui/Button";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";
import { postVehicleData } from "../services/dataFetch";
import ShowOccupiedSlots from "../ui/ShowOccupiedSlots";
import Loader from "../ui/Loader";

const AddVehicle = () => {
  const [inputValues, setInputValues] = useState({
    lisencePlate: "",
    vehicleType: "",
    slotNumber: "",
  });

  const [errorMassage, setErrorMassege] = useState("");
  const { setAllVehicleData, slotsDetails, isFetiching } =
    useVehicleDetailsContext();

  const occupiedSlots = slotsDetails?.filter(
    (slot) => slot.isSlotOccupied === true,
  );

  const onChangeTextHandler = (identifier, text) => {
    setInputValues((inputValues) => {
      return {
        ...inputValues,
        [identifier]: text,
      };
    });
  };

  const formSubmitHandler = () => {
    const isLisensePlateValid = inputValues.lisencePlate.trim().length >= 3;
    const isVehicleTypeValid =
      inputValues.vehicleType.trim().toLowerCase() === "car" ||
      inputValues.vehicleType.trim().toLowerCase() === "truck" ||
      inputValues.vehicleType.trim().toLowerCase() === "bike";
    const slotNum =
      typeof inputValues.slotNumber !== "number" && +inputValues.slotNumber;
    const isSlotNumValueValid = slotNum > 0 && slotNum <= 50;

    const isSlotNumValueTaken = slotsDetails
      .filter((slots) => slots.isSlotOccupied === true)
      ?.some((slot) => slot.slotNumber == inputValues.slotNumber);

    if (!isLisensePlateValid) {
      setErrorMassege("Lisence Plate is not valid!");
      return;
    } else if (!isVehicleTypeValid) {
      setErrorMassege("Supported vehicles are Trucks, Cars and Bikes!");
      return;
    } else if (!isSlotNumValueValid) {
      setErrorMassege("Slots number must be between 1 - 50!");
      return;
    } else if (isSlotNumValueTaken) {
      setErrorMassege(
        "The choosen slot is being taken please choose another one!",
      );
      return;
    }
    const vehicleDetails = {
      lisencePlate: inputValues.lisencePlate,
      vehicleType: inputValues.vehicleType,
      slotNumber: slotNum,
      parkingDate: new Date(),
    };

    setAllVehicleData((vehicleData) => [...vehicleData, vehicleDetails]);
    postVehicleData(vehicleDetails);

    setInputValues((inputValues) => {
      return {
        ...inputValues,
        lisencePlate: "",
        vehicleType: "",
        slotNumber: "",
      };
    });
    setErrorMassege("");
  };
  return (
    <View style={styles.formContainer}>
      <View>
        <Text style={styles.head}>Occupied Slots</Text>
        {isFetiching ? (
          <Loader size={"small"} color={GlobalStyles.colors.danger} />
        ) : (
          <ShowOccupiedSlots occupiedSlots={occupiedSlots} />
        )}
      </View>
      <View>
        <Input
          label={"Lisence Plate"}
          textInputConfig={{
            placeholder: "ABC 123",
            onChangeText: onChangeTextHandler.bind(this, "lisencePlate"),
            value: inputValues.lisencePlate,
          }}
        />
        <View style={styles.middleInput}>
          <Input
            label={"Vehicle Type"}
            textInputConfig={{
              placeholder: "Car",
              onChangeText: onChangeTextHandler.bind(this, "vehicleType"),
              value: inputValues.vehicleType,
            }}
          />
        </View>
        <Input
          label={"Slot Number"}
          textInputConfig={{
            placeholder: "Number from 1-50",
            keyboardType: "decimal-pad",
            onChangeText: onChangeTextHandler.bind(this, "slotNumber"),
            value: inputValues.slotNumber,
          }}
        />
        <Text style={styles.error}>{errorMassage}</Text>
      </View>
      <Button
        onPress={formSubmitHandler}
        backColor={GlobalStyles.colors.success}
        IconDesc={MaterialIcons}
        iconName={"save-alt"}>
        Park Vehicle
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  head: {
    fontSize: 20,
    color: GlobalStyles.colors.textPrimary,
    textAlign: "center",
  },
  formContainer: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.secondary,
    paddingHorizontal: 20,
    gap: 50,
    paddingTop: 30,
  },

  middleInput: {
    paddingVertical: 30,
  },

  error: {
    color: GlobalStyles.colors.danger,
    fontSize: 12,
    paddingLeft: 10,
    paddingTop: 5,
  },
});

export default AddVehicle;
