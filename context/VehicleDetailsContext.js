import { createContext, useContext, useEffect, useState } from "react";
import { fetchVehicleData } from "../services/dataFetch";

const VehicleDetailsContext = createContext();
export const useVehicleDetailsContext = () => useContext(VehicleDetailsContext);
const VehicleContextProvider = ({ children }) => {
  const [allVehicleData, setAllVehicleData] = useState([]);
  const [slotsDetails, setSlotsDetails] = useState([]);
  const [totalAmount, setTotalAmount] = useState([]);
  const [isFetching, setIsFetching] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function getVehicleData() {
      setIsFetching(true);
      setErrorMessage("");
      try {
        const data = await fetchVehicleData(setErrorMessage);
        setAllVehicleData((prev) => {
          const newVehicles = data?.filter(
            (el) =>
              !prev.some((vehicle) => vehicle.licensePlate === el.licensePlate),
          );
          return [...prev, ...newVehicles];
        });
      } catch (error) {
        setErrorMessage("Something went wrong! Please contact support.");
      } finally {
        setIsFetching(false);
      }
    }

    getVehicleData();
  }, []);

  const allSlots = 50;
  useEffect(() => {
    const arrayOfSlots = Array.from({ length: allSlots }, (_, i) => ({
      slotNumber: i + 1,
      isSlotOccupied: false,
    }));
    setSlotsDetails(arrayOfSlots);
  }, []);

  return (
    <VehicleDetailsContext.Provider
      value={{
        allVehicleData,
        setAllVehicleData,
        slotsDetails,
        setSlotsDetails,
        totalAmount,
        setTotalAmount,
        isFetching,
        setIsFetching,
        errorMessage,
      }}>
      {children}
    </VehicleDetailsContext.Provider>
  );
};

export default VehicleContextProvider;
