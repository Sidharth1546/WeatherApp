import axios from "axios";

export const geo_api = axios.create({
    baseURL: import.meta.env.VITE_GEO_URL,
});

export const forecast_api = axios.create({
    baseURL: import.meta.env.VITE_FORECAST_URL,
});