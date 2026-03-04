import { StyleSheet, Text, View } from "react-native";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";
import { useEffect, useState } from "react";
import GlobalStyles from "../constants/GlobalStyles";
import Loader from "../ui/Loader";
import { MaterialIcons } from "@expo/vector-icons";

const Reports = () => {
  const { allVehicleData, totalAmount, isFetching, errorMessage } =
    useVehicleDetailsContext();
  const [filteredVehicles, setFilteredVehicles] = useState({
    allParkedVehicle: [],
    trucks: [],
    cars: [],
    bikes: [],
  });

  const totalPaymentsReport = totalAmount.reduce(
    (initialAmount, parkAmount) => initialAmount + parkAmount,
    0,
  );

  const isErrorOccurred = errorMessage.length > 0;

  const updateFilteredVehiclesHandler = () => {
    setFilteredVehicles((prev) => {
      const updated = {
        allParkedVehicle: [...prev.allParkedVehicle],
        trucks: [...prev.trucks],
        cars: [...prev.cars],
        bikes: [...prev.bikes],
      };

      allVehicleData.forEach((vehicle) => {
        const vehicleType = vehicle.vehicleType.trim().toLowerCase();

        const alreadyExists = updated.allParkedVehicle.find(
          (v) => v.licensePlate === vehicle.licensePlate,
        );

        if (!alreadyExists) {
          updated.allParkedVehicle.push(vehicle);

          if (vehicleType === "truck") updated.trucks.push(vehicle);
          if (vehicleType === "car") updated.cars.push(vehicle);
          if (vehicleType === "bike") updated.bikes.push(vehicle);
        }
      });

      return updated;
    });
  };

  useEffect(() => {
    if (allVehicleData.length <= 0) return;
    updateFilteredVehiclesHandler();
  }, [allVehicleData]);

  return (
    <View style={styles.container}>
      <Text style={styles.head}>All Parking Performance Reports</Text>
      <View style={styles.reportItem}>
        <Text style={styles.description}>Parking Incomes</Text>
        <Text style={styles.amount}>Ushs {totalPaymentsReport}</Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={styles.description}>Vehicles parked</Text>
        <Text style={styles.amount}>
          {isErrorOccurred ? (
            <MaterialIcons
              name="error"
              size={24}
              color={GlobalStyles.colors.warning}
            />
          ) : (
            <>
              {isFetching ? (
                <Loader size={"small"} color={GlobalStyles.colors.secondary} />
              ) : (
                filteredVehicles.allParkedVehicle?.length
              )}
            </>
          )}
        </Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={styles.description}>Trucks </Text>
        <Text style={styles.amount}>
          {isErrorOccurred ? (
            <MaterialIcons
              name="error"
              size={24}
              color={GlobalStyles.colors.warning}
            />
          ) : (
            <>
              {isFetching ? (
                <Loader size={"small"} color={GlobalStyles.colors.secondary} />
              ) : (
                filteredVehicles.trucks?.length
              )}
            </>
          )}
        </Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={styles.description}>Cars </Text>
        <Text style={styles.amount}>
          {isErrorOccurred ? (
            <MaterialIcons
              name="error"
              size={24}
              color={GlobalStyles.colors.warning}
            />
          ) : (
            <>
              {isFetching ? (
                <Loader size={"small"} color={GlobalStyles.colors.secondary} />
              ) : (
                filteredVehicles.cars?.length
              )}
            </>
          )}
        </Text>
      </View>
      <View style={styles.reportItem}>
        <Text style={styles.description}>Bikes </Text>
        <Text style={styles.amount}>
          {isErrorOccurred ? (
            <MaterialIcons
              name="error"
              size={24}
              color={GlobalStyles.colors.warning}
            />
          ) : (
            <>
              {isFetching ? (
                <Loader size={"small"} color={GlobalStyles.colors.secondary} />
              ) : (
                filteredVehicles.bikes?.length
              )}
            </>
          )}
        </Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 30,
    paddingHorizontal: 20,
    backgroundColor: GlobalStyles.colors.secondary,
    paddingTop: 30,
  },
  head: {
    fontSize: 24,
    textAlign: "center",
    color: GlobalStyles.colors.textPrimary,
    fontWeight: "600",
    paddingBottom: 10,
  },
  reportItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: GlobalStyles.colors.primary,
  },
  description: { color: GlobalStyles.colors.secondary, fontSize: 18 },
  amount: {
    fontSize: 16,
    color: GlobalStyles.colors.secondary,
    fontWeight: "700",
  },
});
export default Reports;
