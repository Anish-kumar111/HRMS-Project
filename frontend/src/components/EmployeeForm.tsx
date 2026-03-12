import { useState, useEffect } from "react"

export type Employee = {
  id?: number
  employee_id: string
  full_name: string
  email: string
  department: string
}

export type EmployeePayload = {
  employee_id: string
  full_name: string
  email: string
  department: string
}

interface Props {
  open: boolean
  onClose: () => void
  onSubmit: (data: EmployeePayload) => void
  initialData?: Employee | null
  error?: string | null
  loading?: boolean
}

type FormErrors = {
  employee_id?: string
  full_name?: string
  email?: string
  department?: string
}

const departments = [
  "Engineering",
  "HR",
  "Finance",
  "Marketing",
  "Sales",
  "Support",
  "Operations",
  "IT",
  "Admin",
  "Management"
]

export default function EmployeeFormModal({
  open,
  onClose,
  onSubmit,
  initialData,
  error,
  loading
}: Props) {

  const [employeeId, setEmployeeId] = useState<string>("")
  const [fullName, setFullName] = useState<string>("")
  const [email, setEmail] = useState<string>("")
  const [department, setDepartment] = useState<string>("")

  const [formErrors, setFormErrors] = useState<FormErrors>({})



  useEffect(() => {

    if (initialData) {

      setEmployeeId(initialData.employee_id)
      setFullName(initialData.full_name)
      setEmail(initialData.email)
      setDepartment(initialData.department)

    } else {

      setEmployeeId("")
      setFullName("")
      setEmail("")
      setDepartment("")

    }

    setFormErrors({})

  }, [initialData, open])



  const validate = (): boolean => {

    const errors: FormErrors = {}

    if (!employeeId.trim()) errors.employee_id = "Employee ID is required"
    if (!fullName.trim()) errors.full_name = "Full name is required"

    if (!email.trim()) {
      errors.email = "Email is required"
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      errors.email = "Invalid email address"
    }

    if (!department) errors.department = "Department is required"

    setFormErrors(errors)

    return Object.keys(errors).length === 0

  }



  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {

    e.preventDefault()

    if (!validate()) return

    onSubmit({
      employee_id: employeeId,
      full_name: fullName,
      email,
      department
    })

  }



  if (!open) return null



  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {initialData ? "Update Employee" : "Add Employee"}
        </h2>


        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {error}
          </p>
        )}


        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Employee ID */}

          <div>

            <label className="block text-sm font-medium mb-1">
              Employee ID
            </label>

            <input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              className={`w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500
                ${formErrors.employee_id ? "border-red-500" : "border-gray-300"}`}
            />

            {formErrors.employee_id && (
              <p className="text-red-500 text-xs mt-1">
                {formErrors.employee_id}
              </p>
            )}

          </div>


          {/* Full Name */}

          <div>

            <label className="block text-sm font-medium mb-1">
              Full Name
            </label>

            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500
                ${formErrors.full_name ? "border-red-500" : "border-gray-300"}`}
            />

            {formErrors.full_name && (
              <p className="text-red-500 text-xs mt-1">
                {formErrors.full_name}
              </p>
            )}

          </div>


          {/* Email */}

          <div>

            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500
                ${formErrors.email ? "border-red-500" : "border-gray-300"}`}
            />

            {formErrors.email && (
              <p className="text-red-500 text-xs mt-1">
                {formErrors.email}
              </p>
            )}

          </div>


          {/* Department */}

          <div>

            <label className="block text-sm font-medium mb-1">
              Department
            </label>

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className={`w-full border rounded-lg p-2 outline-none focus:ring-2 focus:ring-blue-500
                ${formErrors.department ? "border-red-500" : "border-gray-300"}`}
            >
              <option value="">Select Department</option>

              {departments.map((dep) => (
                <option key={dep} value={dep}>
                  {dep}
                </option>
              ))}

            </select>

            {formErrors.department && (
              <p className="text-red-500 text-xs mt-1">
                {formErrors.department}
              </p>
            )}

          </div>


          {/* Buttons */}

          <div className="flex gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="w-1/2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="w-1/2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>

          </div>

        </form>

      </div>

    </div>

  )
}