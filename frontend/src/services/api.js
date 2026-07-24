import axios from "axios";

const API = axios.create({
  baseURL: "https://ai-resume-analyzer-backend-aqji.onrender.com",
});

export default API;
