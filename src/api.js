import axios from "axios";

const api = axios.create({
  baseURL: "https://testproject-production-096b.up.railway.app/api",
  timeout: 10000,
});

export default api;