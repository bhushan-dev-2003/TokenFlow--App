import axios from "axios";
import { getToken, doLogout } from "../Auth/Index";

// Base URL for all API requests
export const BASE_URL = "http://localhost:8082";

// =======================
// 🌐 Public Axios Instance (Login / Register)
// =======================
export const myAxios = axios.create({
  baseURL: BASE_URL,
});

// =======================
// 🔒 Private Axios Instance (Protected Routes)
// =======================
export const privateAxios = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// =======================
// 🔐 REQUEST INTERCEPTOR
// =======================
privateAxios.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// =======================
// 🚨 RESPONSE INTERCEPTOR
// =======================
privateAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      // Network error
      console.error("Network error:", error);
      return Promise.reject(error);
    }

    const status = error.response.status;

    if (status === 401) {
      console.warn("Unauthorized: Token expired or invalid");
      doLogout(() => {
        window.location.href = "/login";
      });
    } else if (status === 403) {
      console.warn("Forbidden: You do not have access to this resource");
      // Optional: redirect to unauthorized page or show toast
      // window.location.href = "/unauthorized";
    }

    return Promise.reject(error);
  }
);