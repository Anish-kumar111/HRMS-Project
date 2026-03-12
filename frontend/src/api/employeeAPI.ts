import { apiClient } from "./client"

export const getEmployees = async (page: number, limit: number) => {

    const res = await apiClient.get(`/employees?page=${page}&limit=${limit}`)

    return res.data
}

export const createEmployee = async (data: object) => {
    const res = await apiClient.post("/employees", data)
    return res.data
}

export const updateEmployee = async (id: number, data: object) => {
    const res = await apiClient.post(`/employees/${id}`, data)
    return res.data
}

export const deleteEmployee = async (id: number) => {
    const res = await apiClient.delete(`/employees/${id}`)
    return res.data
}
