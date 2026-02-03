import axios from "axios";

export const fetchKitchenStatus = async () => {
  return {
    open: false,
    openTime: "7:00 PM",
    closeTime: "3:00 AM"
  }
  const res = await axios.get("http://localhost:8080/api/public/status");
  return res.data;
};
