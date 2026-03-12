import { useEffect, useState } from "react"
import { getAttendanceByEmployee, markAttendance } from "../api/attendanceAPI"
import { useNavigate } from "react-router-dom"
import axios from "axios"

interface Props {
  employee: any
  employeeId: number
  onClose: () => void
}

interface Attendance {
  date: string
  status: string
}

const todayDate = new Date().toISOString().split("T")[0]

export default function AttendanceCalendar({
  employee,
  employeeId,
  onClose,
}: Props) {

  const [attendance, setAttendance] = useState<Attendance[]>([])
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [marking, setMarking] = useState<boolean>(false)

  const navigate = useNavigate()

  useEffect(() => {
    loadAttendance()
  }, [employeeId])


  const loadAttendance = async (): Promise<void> => {

    try {

      setLoading(true)
      setError(null)

      const data: Attendance[] = await getAttendanceByEmployee(employeeId)

      setAttendance(data)

    } catch (err) {

      console.error(err)
      setError("Failed to load attendance")

    } finally {

      setLoading(false)

    }

  }


  const attendanceMap: Record<string, string> = {}

  attendance.forEach((a) => {
    attendanceMap[a.date] = a.status
  })


  const today = new Date()
  const year = today.getFullYear()
  const month = today.getMonth()

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  const monthName = today.toLocaleString("default", { month: "long" })


  const handleDayClick = (dateString: string) => {

    const existing = attendanceMap[dateString]

    if (!existing) {
      setSelectedDate(dateString)
    } else {
      alert(`Already marked as ${existing}`)
    }

  }


  const handleMark = async (
    date: string,
    status: "Present" | "Absent"
  ): Promise<void> => {

    try {

      setMarking(true)
      setError(null)

      await markAttendance(date, employeeId, status)

      setAttendance(prev => [
        ...prev,
        { date, status }
      ])

      setSelectedDate(null)



    } catch (err: unknown) {

      let msg = ""

      if (axios.isAxiosError(err)) {
        msg = err.response?.data?.detail ?? err.message
      }

      console.error(msg)

      setError(`Failed to mark attendance${msg ? ` - ${msg}` : ""}`)

    } finally {

      setMarking(false)
      setSelectedDate(null)

    }

  }


  return (

    <div className="w-[420px] bg-white shadow-lg border-l p-6">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-4">

        <h3 className="text-lg font-semibold">
          Attendance Calendar {employee.employee_id}
        </h3>

        <button
          onClick={onClose}
          className="text-gray-500 hover:text-black"
        >
          ✕
        </button>

      </div>


      {/* ERROR */}

      {error && (
        <div className="mb-4 text-red-500 text-sm">
          {error}
        </div>
      )}


      {/* LOADING */}

      {loading ? (

        <div className="text-center py-6 text-gray-500">
          Loading attendance...
        </div>

      ) : (

        <>
          {/* MONTH */}

          <h4 className="text-center font-medium mb-4">
            {monthName} {year}
          </h4>


          {/* CALENDAR */}

          <div className="grid grid-cols-7 gap-2 text-sm text-center">

            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="font-medium text-gray-500">
                {d}
              </div>
            ))}


            {days.map((day) => {

              const dateString =
                `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`

              const isFuture = dateString > todayDate

              const status = attendanceMap[dateString]

              let color = "bg-gray-100"

              if (status === "Present") color = "bg-green-400 text-white"
              if (status === "Absent") color = "bg-red-400 text-white"

              return (

                <div
                  key={day}
                  onClick={() => !isFuture && handleDayClick(dateString)}
                  className={`h-10 flex items-center justify-center rounded transition
        ${isFuture ? "bg-gray-200 text-gray-400 cursor-not-allowed" : "cursor-pointer hover:scale-105"}
        ${!isFuture ? color : ""}
      `}
                >
                  {day}
                </div>

              )

            })}

          </div>

        </>

      )}


      {/* LEGEND */}

      <div className="flex gap-4 mt-6 text-sm">

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-green-400 rounded"></div>
          Present
        </div>

        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-red-400 rounded"></div>
          Absent
        </div>

        <div
          onClick={() => navigate(`/attendance/${employee.employee_id}`)}
          className="text-blue-500 cursor-pointer"
        >
          View All Records
        </div>

      </div>



      {/* ATTENDANCE POPUP */}

      {selectedDate && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white rounded-xl p-6 w-[300px] shadow-lg">

            <h3 className="text-lg font-semibold mb-4 text-center">
              Mark Attendance
            </h3>

            <p className="text-center text-sm mb-6">
              {selectedDate}
            </p>

            <div className="flex gap-3">

              <button
                disabled={marking}
                onClick={() => handleMark(selectedDate, "Present")}
                className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 disabled:opacity-50"
              >
                {marking ? "Saving..." : "Present"}
              </button>

              <button
                disabled={marking}
                onClick={() => handleMark(selectedDate, "Absent")}
                className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600 disabled:opacity-50"
              >
                {marking ? "Saving..." : "Absent"}
              </button>

            </div>

            <button
              onClick={() => setSelectedDate(null)}
              className="w-full mt-4 border py-2 rounded hover:bg-gray-100"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </div>

  )
}
