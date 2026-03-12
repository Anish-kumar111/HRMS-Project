import { apiClient } from "./client"

export const getDashboardSummary = async () => {

  const res = await apiClient.get("/dashboard/summary")

  return res.data

}