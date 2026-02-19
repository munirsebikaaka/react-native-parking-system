import axios from "axios";

const FETCHING_DATA_URL =
  "https://parking-sytem-99ba1-default-rtdb.europe-west1.firebasedatabase.app/";

export const postVehicleData = (data) => {
  axios.post(`${FETCHING_DATA_URL}data.json`, data);
};
export async function fetchVehicleData() {
  const response = await axios.get(`${FETCHING_DATA_URL}data.json`);
  const vehicleData = [];
  for (const key in response.data) {
    const vehicle = {
      id: key,
      lisencePlate: response.data[key].lisencePlate,
      parkingDate: response.data[key].parkingDate,
      vehicleType: response.data[key].vehicleType,
      slotNumber: response.data[key].slotNumber,
    };
    vehicleData.push(vehicle);
  }

  return vehicleData;
}

export default function deleteVehicleFromFirebase(id) {
  axios.delete(`${FETCHING_DATA_URL}data/${id}.json`);
}
