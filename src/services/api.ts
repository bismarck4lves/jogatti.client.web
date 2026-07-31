import axios, { AxiosInstance } from "axios";
import { requestInterceptor } from "./handlers";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/";

export const createApiInstance = (version?: number): AxiosInstance => {
  const instance = axios.create({
    baseURL: `${API_URL}v${version}/`,
  });
  instance.interceptors.request.use(requestInterceptor);
  return instance;
};

const api = createApiInstance(1);

export { api };
export default api;
