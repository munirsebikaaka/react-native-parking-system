import { FlatList, StyleSheet, Text, View } from "react-native";
import { useVehicleDetailsContext } from "../context/VehicleDetailsContext";
import { AntDesign } from "@expo/vector-icons";
import GlobalStyles from "../constants/GlobalStyles";
import Loader from "../ui/Loader";

const Slots = () => {
  const { slotsDetails, isFetching, errorMessage } = useVehicleDetailsContext();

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
              <FlatList
                data={slotsDetails}
                keyExtractor={(item) => item.slotNumber}
                renderItem={(itemData) => {
                  return (
                    <View style={styles.slotItem}>
                      <Text style={styles.slot}>
                        Slot: {itemData.item.slotNumber}
                      </Text>
                      <Text
                        style={[
                          styles.status,
                          {
                            color: itemData.item.isSlotOccupied
                              ? GlobalStyles.colors.danger
                              : GlobalStyles.colors.success,
                          },
                        ]}>
                        {itemData.item.isSlotOccupied
                          ? "Occupied"
                          : "Available"}
                      </Text>
                      <AntDesign
                        name="check"
                        size={24}
                        color={
                          itemData.item.isSlotOccupied
                            ? GlobalStyles.colors.danger
                            : GlobalStyles.colors.success
                        }
                      />
                    </View>
                  );
                }}
              />
            </View>
          )}
        </>
      )}
    </>
  );
};
const styles = StyleSheet.create({
  slot: {
    fontSize: 16,
    fontWeight: "600",
    color: GlobalStyles.colors.textPrimary,
  },
  container: {
    backgroundColor: GlobalStyles.colors.secondary,
    flex: 1,
    paddingHorizontal: 20,
  },
  slotItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: 20,
    marginTop: 10,
    borderRadius: 8,
  },
  status: {
    fontSize: 15,
    fontWeight: "500",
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
export default Slots;
