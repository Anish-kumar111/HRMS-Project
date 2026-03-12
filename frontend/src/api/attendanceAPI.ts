import { apiClient } from "./client"

export const markAttendance = async (
    date: string,
    employeeId: number,
    status: string
) => {

    await apiClient.post("/attendance", {
        employee_id: employeeId,
        date: date || new Date().toISOString().split("T")[0],
        status
    })

}


export const getAttendanceByEmployee = async (id: number) => {

    const res = await apiClient.get(`/attendance/calendar/${id}`)
    return res.data
}

export const getAllAttendance = async (
    employeeId?: string,
    page = 1,
    limit = 5,
    startDate?: string,
    endDate?: string
) => {

    let url = `/attendance?page=${page}&limit=${limit}`

    if (employeeId) {
        url += `&employee_id=${employeeId}`
    }

    if (startDate) {
        url += `&start_date=${startDate}`
    }

    if (endDate) {
        url += `&end_date=${endDate}`
    }

    const res = await apiClient.get(url)

    return res.data
}

