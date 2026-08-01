import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const submitQuote = (data) => axios.post(`${API}/quote`, data);
export const submitContact = (data) => axios.post(`${API}/contact`, data);
export const subscribeNewsletter = (email) => axios.post(`${API}/newsletter`, { email });
