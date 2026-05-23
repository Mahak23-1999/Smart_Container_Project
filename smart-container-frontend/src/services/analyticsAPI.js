import axios from "axios";

const BASE_URL = "http://localhost:5000/api/analytics";

export const getTrend = () => axios.get(`${BASE_URL}/trend`);
export const getWeekly = () => axios.get(`${BASE_URL}/weekly`);
export const getTop = () => axios.get(`${BASE_URL}/top`);
export const getRate = () => axios.get(`${BASE_URL}/rate`);
export const getPrediction = () => axios.get(`${BASE_URL}/predict`);