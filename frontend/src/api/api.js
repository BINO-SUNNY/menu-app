import axios from "axios";

const BASE_URL = process.env.REACT_APP_BACKEND_URL;

// API for MENUS (Food, Drinks, etc.)
export const menuAPI = axios.create({
  baseURL: `${BASE_URL}/menus`
});

// API for MENU ITEMS (dishes)
export const itemAPI = axios.create({
  baseURL: `${BASE_URL}/menu-items`
});