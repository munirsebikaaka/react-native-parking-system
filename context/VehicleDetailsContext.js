import { createContext, useContext, useEffect, useState } from "react";
import { fetchVehicleData } from "../services/dataFetch";

const VehicleDetailesContext = createContext();
export const useVehicleDetailsContext = () =>
  useContext(VehicleDetailesContext);
const VehicleContextProvider = ({ children }) => {
  const [allVehicleData, setAllVehicleData] = useState([]);
  const [slotsDetails, setSlotsDetails] = useState([]);
  const [totalAmount, setTotalAmount] = useState([]);
  const [isFetiching, setIsFetching] = useState(true);

  useEffect(() => {
    async function getVehicleData() {
      setIsFetching(true);
      const data = await fetchVehicleData();
      setAllVehicleData((prev) => {
        const newVehicles = data.filter(
          (el) =>
            !prev.some((vehicle) => vehicle.lisencePlate === el.lisencePlate),
        );

        return [...prev, ...newVehicles];
      });
      setIsFetching(false);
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
    <VehicleDetailesContext.Provider
      value={{
        allVehicleData,
        setAllVehicleData,
        slotsDetails,
        setSlotsDetails,
        totalAmount,
        setTotalAmount,
        isFetiching,
        setIsFetching,
      }}>
      {children}
    </VehicleDetailesContext.Provider>
  );
};

export default VehicleContextProvider;
