import axios from "axios";

// 1. We use import.meta.env for Vite
// 2. We point to 8081 because that is where your Spring Boot is running
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/api";

const api = axios.create({
  baseURL: API_BASE_URL
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;