import axios from "axios";

// This keeps localhost for your computer, but uses Render for the deployed site
const API_BASE_URL = import.meta.env.VITE_API_URL || "https://my-app-backend-z329.onrender.com/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true // This is safe and helps with the CORS we fixed earlier
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;