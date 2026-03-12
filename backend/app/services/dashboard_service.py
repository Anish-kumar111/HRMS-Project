from sqlalchemy import func
from sqlalchemy.orm import Session
from app.models.employee import Employee
from app.models.attendance import Attendance
from datetime import date

def get_dashboard_summary(db: Session):

    today = date.today()

    total_employees = db.query(func.count(Employee.id)).scalar()

    present_today = (
        db.query(func.count(Attendance.id))
        .filter(
            Attendance.date == today,
            Attendance.status == "Present"
        )
        .scalar()
    )

    absent_today = (
        db.query(func.count(Attendance.id))
        .filter(
            Attendance.date == today,
            Attendance.status == "Absent"
        )
        .scalar()
    )

    total_attendance = db.query(func.count(Attendance.id)).scalar()

    return {
        "total_employees": total_employees,
        "present_today": present_today,
        "absent_today": absent_today,
        "total_attendance_records": total_attendance
    }