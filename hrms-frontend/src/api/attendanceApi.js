import axios from "axios";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
const API = axios.create({
  baseURL: BASE,
});

export const markAttendance = (data) => API.post("/attendance", data);
export const getAttendance = () => API.get("/attendance");
// delete by employee_id and date (YYYY-MM-DD)
export const deleteAttendance = (employee_id, date) =>
  API.delete(`/attendance/${employee_id}/${date}`);
