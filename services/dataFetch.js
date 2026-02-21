import axios from "axios";

const FETCHING_DATA_URL =
  "https://parking-sytem-99ba1-default-rtdb.europe-west1.firebasedatabase.app/";

export const postVehicleData = (data) => {
  axios.post(`${FETCHING_DATA_URL}data.json`, data);
};
export async function fetchVehicleData(setErrorMessage) {
  setErrorMessage("");
  try {
    const response = await axios.get(`${FETCHING_DATA_URL}data.json`);

    const data = response.data || {};
    const vehicleData = [];
    for (const key in data) {
      const vehicle = {
        id: key,
        licensePlate: data[key].licensePlate,
        parkingDate: data[key].parkingDate,
        vehicleType: data[key].vehicleType,
        slotNumber: data[key].slotNumber,
      };
      vehicleData.push(vehicle);
    }
    return vehicleData;
  } catch (error) {
    setErrorMessage(`Unable to connect! ${error.message}`);
    return [];
  }
}

export default function deleteVehicleFromFirebase(id) {
  axios.delete(`${FETCHING_DATA_URL}data/${id}.json`);
}
