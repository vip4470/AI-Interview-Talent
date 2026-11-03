import axios from "axios";

const URL =
  import.meta.env.PROD
    ? import.meta.env.VITE_BACKEND_URL
    : "http://localhost:5000/";

const api = axios.create({
  baseURL: URL,
  withCredentials: true,
});

export default api;
