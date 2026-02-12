import { createContext, useContext, useEffect, useState } from "react";

const VehicleDetailesContext = createContext();
export const useVehicleDetailsContext = () =>
  useContext(VehicleDetailesContext);
const VehicleContextProvider = ({ children }) => {
  const [allVehicleData, setAllVehicleData] = useState([]);
  const [slotsDetails, setSlotsDetails] = useState([]);
  const [totalAmount, setTotalAmount] = useState([]);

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
      }}>
      {children}
    </VehicleDetailesContext.Provider>
  );
};

export default VehicleContextProvider;
