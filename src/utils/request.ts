import axios from "axios";
import Cookies from "js-cookie";

const request = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  withCredentials: true, // để gửi cookie nếu cần
  timeout: 60000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${import.meta.env.VITE_REQUEST_TOKEN || ""}`, // API key
    "x-user-token": import.meta.env.VITE_REQUEST_X_USER_TOKEN || Cookies.get("token") || "", // ✅ Lấy từ env hoặc cookie
  },
});

// Thêm interceptor để cập nhật token mỗi lần gọi request
request.interceptors.request.use((config) => {
  const userToken = import.meta.env.VITE_REQUEST_X_USER_TOKEN || Cookies.get("token");
  if (userToken && config.headers) {
    config.headers["x-user-token"] = userToken;
  }
  return config;
});

export default request;
