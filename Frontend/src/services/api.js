import axios from "axios";

const api = axios.create({
    baseURL: (import.meta.env.VITE_API_URL || "http://localhost:5000")
        .replace(/\/$/, "")
        .replace(/\/api$/, "") + "/api"
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export const errorMessage = (error) =>
    error.response?.data?.message ||
    error.message ||
    "Request failed";

export default api;