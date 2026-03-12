import axios from "axios"

export const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_APP_BACKEND_URL}/api/v1`,
  headers: {
    "Content-Type": "application/json"
  }
})
