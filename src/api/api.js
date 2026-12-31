
import axios from "axios";
import { API_BASE_URL } from "../config";

// Central Axios instance
export const api = axios.create({
  baseURL: API_BASE_URL.replace(/\/+$/, ""),
  withCredentials: false,
  headers: {
    Accept: "application/json",
  },
});

// Build image and other resource URLs
export const getApiUrl = (path) => {
  if (!path) return "";

  // Already an absolute URL
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${API_BASE_URL.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
};

// Authentication
export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

// Admin
export async function loginAdmin(credentials) {
  const res = await api.post("/api/auth/login", credentials);
  return res.data;
}

export async function registerAdmin(data) {
  const res = await api.post("/api/auth/register", data);
  return res.data;
}

// Blogs
export async function getBlogs() {
  const res = await api.get("/api/blog");
  return res.data;
}

export async function getBlogById(id) {
  const res = await api.get(`/api/blog/${id}`);
  return res.data;
}

export async function createBlog(blog) {
  const res = await api.post("/api/blog", blog);
  return res.data;
}

export async function updateBlog(id, formData) {
  const res = await api.put(`/api/blog/update/${id}`, formData);
  return res.data;
}

export async function deleteBlog(id) {
  const res = await api.delete(`/api/blog/${id}`);
  return res.data;
}

// Gallery
export async function uploadGallery(file) {
  const form = new FormData();
  form.append("File", file);
  form.append("Title", "Image");

  const res = await api.post("/api/Upload/upload-gallery", form);
  return res.data;
}

export async function listGallery() {
  const res = await api.get("/api/Upload/gallery");
  return res.data;
}

export async function updateGallery(id, file, title) {
  const form = new FormData();

  if (file) form.append("File", file);
  if (title) form.append("Title", title);

  const res = await api.put(`/api/Upload/gallery/${id}`, form);
  return res.data;
}

export async function deleteGallery(id) {
  const res = await api.delete(`/api/Upload/gallery/${id}`);
  return res.data;
}

export async function getGalleryById(id) {
  const res = await api.get(`/api/Upload/gallery/${id}`);
  return res.data;
}

// Events
export async function getEvents() {
  const res = await api.get("/api/events");
  return res.data;
}

export async function addEvent(data) {
  const res = await api.post("/api/events", data);
  return res.data;
}

export async function deleteEvent(id) {
  const res = await api.delete(`/api/events/${id}`);
  return res.data;
}
