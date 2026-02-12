import { StyleSheet, Text, View } from "react-native";
import Input from "../ui/Input";
import { useEffect, useState } from "react";
import GlobalStyles from "../constants/GlobalStyles";
import { MaterialIcons } from "@expo/vector-icons";
import Button from "../ui/Button";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";

const AddVehicle = () => {
  const [inputValues, setInputValues] = useState({
    lisencePlate: "",
    vehicleType: "",
    slotNumber: "",
  });

  const [errorMassage, setErrorMassege] = useState("");
  const { allVehicleData, setAllVehicleData, setSlotsDetails, slotsDetails } =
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

  const updateSlotStatus = () => {
    setSlotsDetails((slots) =>
      slots.map((slot) => {
        const isOccupied = allVehicleData.some(
          (vehicle) => vehicle.slotNumber === slot.slotNumber,
        );
        return { ...slot, isSlotOccupied: isOccupied };
      }),
    );
  };

  useEffect(() => {
    if (allVehicleData.length > 0) updateSlotStatus();
  }, [allVehicleData]);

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

  occupiedSlots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
  },
  slotNumber: {
    color: GlobalStyles.colors.danger,
  },
  defaultMsg: {
    fontSize: 12,
    color: GlobalStyles.colors.danger,
  },
});

export default AddVehicle;
