import axios from "axios";

const envURL = (import.meta.env.VITE_API_URL && import.meta.env.VITE_API_URL.trim()) || "";
const port = window.location.port;
let baseURL = envURL || `${window.location.origin}/api`;

if (!envURL && (port === "5173" || port === "5174")) {
  baseURL = "http://localhost:8000/api";
}

const client = axios.create({
  baseURL,
  timeout: 10000
});

export default client;
