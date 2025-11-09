import axios from "axios";

const API_BASE = "http://localhost:5050/api";

// Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE,
});

// Automatically attach JWT to every request
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Centralized API object
export const api = {
  // JSON requests
  get: (url) => axiosInstance.get(url),
  post: (url, data) => axiosInstance.post(url, data),
  put: (url, data, config = {}) => {
    // Automatically detect FormData
    const isFormData = data instanceof FormData;
    return axiosInstance.put(url, data, {
      ...config,
      headers: {
        ...(config.headers || {}),
        "Content-Type": isFormData ? "multipart/form-data" : "application/json",
      },
    });
  },
  delete: (url) => axiosInstance.delete(url),
  upload: (url, formData) =>
    axiosInstance.post(url, formData, { headers: { "Content-Type": "multipart/form-data" } }),
  getMyMemories: () => axiosInstance.get("/memories/mine"),
};

export default API_BASE;
