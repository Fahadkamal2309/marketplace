import axios from "axios";

const API = axios.create({
  baseURL: "https://marketplace-backend-pcfo.onrender.com" // <-- your backend port
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});


export default API;
