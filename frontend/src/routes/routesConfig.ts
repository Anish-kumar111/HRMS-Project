import EmployeesPage from "../pages/Employee"
import AttendancePage from "../pages/Attendance"

export const routes = [

  {
    path: "/",
    name: "Dashboard",
    component: EmployeesPage,
    showInSidebar: true
  },

  {
    path: "/attendance",
    name: "Attendance",
    component: AttendancePage,
    showInSidebar: true
  },

  {
    path: "/attendance/:employee_id",
    name: "Attendance",
    component: AttendancePage,
    showInSidebar: false
  }

]
