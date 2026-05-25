import axios from "axios";

const api = axios.create({
 // baseURL: "http://localhost:5000/api",
 baseURL: "https://chat-app-backend-1-m5c7.onrender.com/api"
});

export default api;