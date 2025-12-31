import axios from "axios";

const API = axios.create({
  baseURL: "https://car-pooling-app.onrender.com/api", // backend port
});

API.interceptors.request.use(req => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
