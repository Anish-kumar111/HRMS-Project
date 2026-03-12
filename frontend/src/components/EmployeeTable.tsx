export default function EmployeeTable({
    employees,
    onEdit,
    onDelete,
    // onMarkAttendance,
    onViewAttendance
}: any) {

    return (

        <table className="w-full text-sm">

            <thead className="bg-gray-100">

                <tr>

                    <th className="p-3 text-left">Employee</th>
                    <th className="text-left">Email</th>
                    <th className="text-left">Present Days</th>
                    <th className="text-left">Department</th>
                    <th className="text-left">Actions</th>

                </tr>

            </thead>

            <tbody>

                {employees.map((emp: any) => (

                    <tr key={emp.id} className="border-t">

                        <td className="p-3 font-medium">
                            {emp.full_name}
                        </td>

                        <td>{emp.email}</td>
                        <td>{emp.present_days}</td>


                        <td>{emp.department}</td>

                        <td className="flex gap-2 py-2">

                            <button
                                onClick={() => onEdit(emp)}
                                className="text-blue-600"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete(emp)}
                                className="text-red-600"
                            >
                                Delete
                            </button>

                            {/* <button
                                onClick={() => onMarkAttendance(new Date(),emp, "Present")}
                                className="bg-green-500 text-white px-2 py-1 rounded"
                            >
                                Present
                            </button>

                            <button
                                onClick={() => onMarkAttendance(new Date(),emp, "Absent")}
                                className="bg-red-500 text-white px-2 py-1 rounded"
                            >
                                Absent
                            </button> */}

                            <button
                                onClick={() => onViewAttendance(emp)}
                                className="bg-purple-600 text-white px-2 py-1 rounded"
                            >
                                Apply Attendance
                            </button>


                        </td>

                    </tr>

                ))}

            </tbody>

        </table>
    )
}
