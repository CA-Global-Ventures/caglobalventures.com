import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

const http = axios.create({ baseURL: API, withCredentials: true });
export default http;

// Marketing
export const submitContact = (data) => http.post("/contact", data);
export const subscribeNewsletter = (email) => http.post("/newsletter", { email });

// Auth (Emergent Google Auth)
export const postSession = (sessionId) =>
  http.post("/auth/session", {}, { headers: { "X-Session-ID": sessionId } });
export const getMe = () => http.get("/auth/me");
export const logout = () => http.post("/auth/logout");

// Media
export const listGallery = () => http.get("/media");
export const listAllMedia = () => http.get("/media/all");
export const uploadMedia = (formData) => http.post("/media/upload", formData);
export const deleteMedia = (id) => http.delete(`/media/${id}`);
export const fileUrl = (id) => `${API}/files/${id}`;

// Partners
export const listPartners = () => http.get("/partners");
export const createPartner = (data) => http.post("/partners", data);
export const updatePartner = (id, data) => http.put(`/partners/${id}`, data);
export const deletePartner = (id) => http.delete(`/partners/${id}`);
export const reorderPartners = (ids) => http.post("/partners/reorder", { ids });
