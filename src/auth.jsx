import { setAuthToken } from "./api/api";

export function saveToken(token) {
  localStorage.setItem("yc_token", token);
  setAuthToken(token);
}

export function getToken() { return localStorage.getItem("yc_token"); }

export function logout() {
  localStorage.removeItem("yc_token");
  setAuthToken(null);
}
