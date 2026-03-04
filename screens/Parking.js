import { FlatList, StyleSheet, Text, View } from "react-native";
import GlobalStyles from "../constants/GlobalStyles";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";
import Loader from "../ui/Loader";

const Parking = () => {
  const { allVehicleData, isFetching, errorMessage } =
    useVehicleDetailsContext();

  const isErrorOccurred = errorMessage.length > 0;

  return (
    <>
      {isErrorOccurred ? (
        <View style={styles.defaultMsg}>
          <Text style={styles.defaultText}>{errorMessage}</Text>
        </View>
      ) : (
        <>
          {isFetching ? (
            <View style={styles.loaderCell}>
              <Loader size={"large"} color={GlobalStyles.colors.primary} />
            </View>
          ) : (
            <View style={styles.container}>
              {allVehicleData.length === 0 ? (
                <View style={styles.defaultMsg}>
                  <Text style={styles.defaultText}>
                    No Parked Vehicles Yet!
                  </Text>
                </View>
              ) : (
                <FlatList
                  data={allVehicleData}
                  keyExtractor={(item) => item.licensePlate}
                  renderItem={(dataItem) => {
                    return (
                      <View style={styles.listContainer}>
                        <View style={styles.listItem}>
                          <Text style={styles.lisence}>
                            {dataItem.item.licensePlate}
                          </Text>
                          <Text style={styles.type}>
                            {dataItem.item.vehicleType}
                          </Text>
                          <Text style={styles.slot}>
                            Slot: {dataItem.item.slotNumber}
                          </Text>
                        </View>
                      </View>
                    );
                  }}
                />
              )}
            </View>
          )}
        </>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: GlobalStyles.colors.secondary,
  },
  listContainer: {
    flex: 1,
    paddingHorizontal: 10,
  },
  listItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    marginTop: 10,

    borderRadius: 8,
    width: "100%",
  },
  lisence: {
    fontSize: 16,
    fontWeight: "600",
    color: GlobalStyles.colors.textPrimary,
  },
  type: {
    fontSize: 14,
    color: GlobalStyles.colors.textSecondary,
    fontWeight: "400",
  },
  slot: {
    fontSize: 14,
    color: GlobalStyles.colors.textSecondary,
    fontWeight: "400",
  },

  defaultMsg: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  defaultText: {
    fontSize: 24,
    color: GlobalStyles.colors.danger,
    fontWeight: "600",
  },

  loaderCell: {
    flex: 1,
    justifyContent: "center",
  },
});
export default Parking;
