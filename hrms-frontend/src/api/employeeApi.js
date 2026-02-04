import axios from "axios";

const BASE = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";
const API = axios.create({
  baseURL: BASE,
});

export const addEmployee = (data) => API.post("/employees", data);
export const getEmployees = () => API.get("/employees");
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
