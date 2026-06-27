import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export async function getPrediction(expenses) {
  const { data } = await api.post("/predict", { expenses });
  return data;
}

export async function getAnomalies(expenses) {
  const { data } = await api.post("/anomalies", { expenses });
  return data;
}

export default api;
