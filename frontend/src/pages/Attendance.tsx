import { useEffect, useState } from "react"
import { getAllAttendance } from "../api/attendanceAPI"
import Pagination from "../components/Pagination"
import { useParams } from "react-router-dom"
import axios from "axios"

type Attendance = {
    id: number
    full_name: string
    department: string
    date: string
    status: "Present" | "Absent"
}

type AttendanceResponse = {
    data: Attendance[]
    total: number
}

export default function AttendancePage() {

    const { employee_id } = useParams<{ employee_id?: string }>()

    const [employeeId, setEmployeeId] = useState<string>(employee_id || "")
    const [attendance, setAttendance] = useState<Attendance[]>([])

    const [page, setPage] = useState<number>(1)
    const [total, setTotal] = useState<number>(0)

    const [startDate, setStartDate] = useState<string>("")
    const [endDate, setEndDate] = useState<string>("")

    const [loading, setLoading] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)

    const limit = 5


    const loadAttendance = async (id?: string): Promise<void> => {

        try {

            setLoading(true)
            setError(null)

            const emp = id ?? employeeId

            const res: AttendanceResponse = await getAllAttendance(
                emp,
                page,
                limit,
                startDate,
                endDate
            )

            setAttendance(res.data)
            setTotal(res.total)

        } catch (err: unknown) {

            let msg = "Failed to load attendance"

            if (axios.isAxiosError(err)) {
                msg = err.response?.data?.detail ?? err.message
            }

            setError(msg)

        } finally {

            setLoading(false)

        }

    }


    useEffect(() => {

        loadAttendance(employee_id)

        if (!employee_id) return

        setEmployeeId(employee_id)



    }, [employee_id, page])


    const handleSearch = () => {

        setPage(1)

        loadAttendance()

    }


    return (

        <div className="min-h-screen bg-gray-100 p-8">

            <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6">

                <h2 className="text-2xl font-bold mb-6">
                    Attendance Records
                </h2>


                {/* SEARCH */}

                <div className="flex flex-wrap gap-3 mb-6 items-end">

                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            Employee ID
                        </label>

                        <input
                            type="text"
                            value={employeeId}
                            onChange={(e) => setEmployeeId(e.target.value)}
                            className="border p-2 rounded w-44"
                            placeholder="EMP00X"
                        />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            From Date
                        </label>

                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="border p-2 rounded"
                        />
                    </div>


                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-1">
                            To Date
                        </label>

                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="border p-2 rounded"
                        />
                    </div>


                    <button
                        onClick={handleSearch}
                        className="bg-blue-600 text-white px-4 py-2 rounded h-[40px]"
                    >
                        Search
                    </button>


                    <button
                        onClick={() => {

                            setEmployeeId("")
                            setStartDate("")
                            setEndDate("")
                            setPage(1)

                            loadAttendance()

                        }}
                        className="bg-gray-400 text-white px-4 py-2 rounded h-[40px]"
                    >
                        Clear
                    </button>

                </div>


                {/* ERROR */}

                {error && (
                    <div className="mb-4 text-red-500 text-sm">
                        {error}
                    </div>
                )}


                {/* TABLE */}

                <table className="w-full text-sm">

                    <thead className="bg-gray-100">

                        <tr>
                            <th className="p-3 text-left">Full Name</th>
                            <th className="text-left">Department</th>
                            <th className="text-left">Date</th>
                            <th className="text-left">Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {loading ? (

                            <tr>
                                <td colSpan={4} className="text-center py-6 text-gray-500">
                                    Loading attendance...
                                </td>
                            </tr>

                        ) : attendance.length === 0 ? (

                            <tr>
                                <td colSpan={4} className="text-center py-6 text-gray-500">
                                    No attendance records found
                                </td>
                            </tr>

                        ) : (

                            attendance.map((a) => (

                                <tr key={a.id} className="border-t">

                                    <td className="p-3 font-medium">
                                        {a.full_name}
                                    </td>

                                    <td>
                                        {a.department}
                                    </td>

                                    <td>
                                        {a.date}
                                    </td>

                                    <td>

                                        <span
                                            className={`px-2 py-1 rounded text-white text-xs
                      ${a.status === "Present"
                                                    ? "bg-green-500"
                                                    : "bg-red-500"
                                                }`}
                                        >
                                            {a.status}
                                        </span>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>


                {/* PAGINATION */}

                <Pagination
                    page={page}
                    total={total}
                    limit={limit}
                    onPageChange={(p: number) => {
                        setPage(p)
                        loadAttendance()
                    }}
                />

            </div>

        </div>

    )

}