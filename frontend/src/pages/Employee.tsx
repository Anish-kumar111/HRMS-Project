import { useEffect, useState } from "react"

import EmployeeTable from "../components/EmployeeTable"
import EmployeeFormModal from "../components/EmployeeForm"
import AttendanceCalendar from "../components/AttendanceCalendar"
import ConfirmDeleteModal from "../components/DeleteConfirmModal"

import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee
} from "../api/employeeAPI"

import { markAttendance } from "../api/attendanceAPI"
import Pagination from "../components/Pagination"
import { getDashboardSummary } from "../api/dashboardAPI"
import axios from "axios"



interface Employee {
  id: number
  employee_id: string
  full_name: string
  email: string
  department: string
}

interface DashboardSummary {
  total_employees: number
  present_today: number
  absent_today: number
  total_attendance_records: number
}

interface DashboardCardsProps {
  summary: DashboardSummary
}


const DashBoardCards: React.FC<DashboardCardsProps> = ({ summary }) => {
  return <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

    {/* TOTAL EMPLOYEES */}

    <div className="bg-white shadow rounded-xl p-5 border">
      <p className="text-gray-500 text-sm">Total Employees</p>
      <h2 className="text-2xl font-bold text-blue-600">
        {summary.total_employees}
      </h2>
    </div>


    {/* PRESENT TODAY */}

    <div className="bg-white shadow rounded-xl p-5 border">
      <p className="text-gray-500 text-sm">Present Today</p>
      <h2 className="text-2xl font-bold text-green-600">
        {summary.present_today}
      </h2>
    </div>


    {/* ABSENT TODAY */}

    <div className="bg-white shadow rounded-xl p-5 border">
      <p className="text-gray-500 text-sm">Absent Today</p>
      <h2 className="text-2xl font-bold text-red-600">
        {summary.absent_today}
      </h2>
    </div>


    {/* TOTAL ATTENDANCE */}

    <div className="bg-white shadow rounded-xl p-5 border">
      <p className="text-gray-500 text-sm">Total Attendance Records</p>
      <h2 className="text-2xl font-bold text-purple-600">
        {summary.total_attendance_records}
      </h2>
    </div>

  </div>

}



export default function EmployeesPage() {

  const [employees, setEmployees] = useState<Employee[]>([])
  const [summary, setSummary] = useState<DashboardSummary>({
    total_employees: 0,
    present_today: 0,
    absent_today: 0,
    total_attendance_records: 0
  })
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  const limit = 10

  useEffect(() => {
    loadEmployees()
  }, [page])

  // const loadEmployees = async () => {

  //   const res = await getEmployees(page, limit)

  //   setEmployees(res.data)
  //   setTotal(res.total)
  // }

  // const [loading, setLoading] = useState(true)

  const [loadingEmployees, setLoadingEmployees] = useState<boolean>(false)
  const [loadingSummary, setLoadingSummary] = useState<boolean>(false)

  const [employeeError, setEmployeeError] = useState<string | null>(null)
  const [summaryError, setSummaryError] = useState<string | null>(null)

  const [saveEmployeeError, setSaveEmployeeError] = useState<string | null>(null)
  const [savingEmployee, setSavingEmployee] = useState<boolean>(false)

  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<boolean>(false)

  const [showFormModal, setShowFormModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null)

  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<number | null>(null)




  // Load employees
  // const loadEmployees = async () => {
  //   try {
  //     const res = await await getEmployees(page, limit)
  //     // setEmployees(data)
  //     setEmployees(res.data)
  //     setTotal(res.total)
  //   } catch (err) {
  //     console.error("Failed to load employees", err)
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  // const loadSummary = async () => {
  //   const data = await getDashboardSummary()
  //   setSummary(data)
  // }

  const loadEmployees = async (): Promise<void> => {

    try {

      setLoadingEmployees(true)
      setEmployeeError(null)

      const res = await getEmployees(page, limit)

      setEmployees(res.data)
      setTotal(res.total)

    } catch (err: unknown) {

      let msg = "Failed to load employees"

      if (axios.isAxiosError(err)) {
        msg = err.response?.data?.detail ?? err.message
      }

      setEmployeeError(msg)
      console.error(msg)

    } finally {

      setLoadingEmployees(false)

    }

  }

  const loadSummary = async (): Promise<void> => {

    try {

      setLoadingSummary(true)
      setSummaryError(null)

      const data = await getDashboardSummary()

      setSummary(data)

    } catch (err: unknown) {

      let msg = "Failed to load dashboard summary"

      if (axios.isAxiosError(err)) {
        msg = err.response?.data?.detail ?? err.message
      }

      setSummaryError(msg)
      console.error(msg)

    } finally {

      setLoadingSummary(false)

    }

  }



  useEffect(() => {
    loadEmployees()
    loadSummary()
  }, [])



  // Add employee
  const handleAddEmployee = () => {
    setSelectedEmployee(null)
    setShowFormModal(true)
  }



  // Edit employee
  const handleEditEmployee = (emp: Employee) => {
    setSelectedEmployee(emp)
    setShowFormModal(true)
  }

  const handleViewAttendance = (emp: Employee) => {
    setSelectedEmployeeId(emp.id)
    setSelectedEmployee(emp)

    setShowCalendar(true)
  }



  // Save employee (add or update)
  const handleSaveEmployee = async (data: object): Promise<void> => {

    try {

      setSavingEmployee(true)
      setSaveEmployeeError(null)

      if (selectedEmployee) {

        await updateEmployee(selectedEmployee.id, data)

      } else {

        await createEmployee(data)

      }

      setShowFormModal(false)
      loadEmployees()

    } catch (err: unknown) {

      let msg = "Failed to save employee"

      if (axios.isAxiosError(err)) {
        msg = err.response?.data?.detail ?? err.message
      }

      setSaveEmployeeError(msg)
      console.error(msg)

    } finally {

      setSavingEmployee(false)

    }

  }



  // Delete employee
  const handleDeleteClick = (emp: Employee) => {
    setSelectedEmployee(emp)
    setShowDeleteModal(true)
  }


  const handleConfirmDelete = async (): Promise<void> => {

    if (!selectedEmployee) return

    try {

      setDeleting(true)
      setDeleteError(null)

      await deleteEmployee(selectedEmployee.id)

      setShowDeleteModal(false)
      loadEmployees()

    } catch (err: unknown) {

      let msg = "Failed to delete employee. Try again later"

      if (axios.isAxiosError(err)) {
        msg = err.response?.data?.detail ?? err.message
      }

      setDeleteError(msg)
      console.error(msg)

    } finally {

      setDeleting(false)

    }

  }



  // Mark attendance
  const handleMarkAttendance = async (
    date: string,
    emp: Employee,
    status: "Present" | "Absent"
  ) => {

    try {

      await markAttendance(
        date,
        emp.id,
        status,
      )

      alert(`Marked ${status} for ${emp.full_name}`)

    } catch (err) {
      console.error("Attendance failed", err)
    }

  }



  return (

    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6">

        {/* Header Cards */}

        {/* Dashboard Summary */}

        {loadingSummary && (
          <div className="mb-6 text-gray-500 text-sm">
            Loading dashboard summary...
          </div>
        )}

        {summaryError && (
          <div className="mb-6 text-red-500 text-sm">
            {summaryError}
          </div>
        )}

        {!loadingSummary && !summaryError && summary && (
          <div className="mb-6">
            <DashBoardCards summary={summary} />
          </div>
        )}

        {/* Title */}

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Employees
          </h2>

          <button
            onClick={handleAddEmployee}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            + Add Employee
          </button>

        </div>


        {/* Error */}

        {employeeError && (
          <div className="text-red-500 text-sm mb-4">
            {employeeError}
          </div>
        )}


        {/* Loading */}

        {loadingEmployees && (
          <div className="text-center py-6 text-gray-500">
            Loading employees...
          </div>
        )}


        {/* Table + Calendar */}

        {!loadingEmployees && !employeeError && (

          <div className="flex gap-6">

            <div className="flex-1">

              <EmployeeTable
                employees={employees}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteClick}
                onMarkAttendance={handleMarkAttendance}
                onViewAttendance={handleViewAttendance}
              />

              <Pagination
                page={page}
                total={total}
                limit={limit}
                onPageChange={setPage}
              />

            </div>


            {showCalendar && selectedEmployeeId && selectedEmployee && (

              <AttendanceCalendar
                employee={selectedEmployee}
                employeeId={selectedEmployeeId}
                onClose={() => setShowCalendar(false)}
              />

            )}

          </div>

        )}

      </div>



      {/* Add/Edit Modal */}

      <EmployeeFormModal
        open={showFormModal}
        onClose={() => {
          setShowFormModal(false)
          setSaveEmployeeError(null)
        }}
        onSubmit={handleSaveEmployee}
        initialData={selectedEmployee}
        error={saveEmployeeError}
        loading={savingEmployee}
      />



      {/* Delete Confirmation */}

      <ConfirmDeleteModal
        open={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false)
          setDeleteError(null)
        }}
        onConfirm={handleConfirmDelete}
        error={deleteError}
        loading={deleting}
      />

    </div>

  )

}
