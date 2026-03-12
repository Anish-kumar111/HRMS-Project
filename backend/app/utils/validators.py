from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models.employee import Employee
from app.models.attendance import Attendance


def validate_employee_exists(db: Session, employee_id: int):

    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee


def validate_duplicate_attendance(db: Session, employee_id: int, date):

    record = (
        db.query(Attendance)
        .filter(
            Attendance.employee_id == employee_id,
            Attendance.date == date
        )
        .first()
    )

    if record:
        raise HTTPException(
            status_code=409,
            detail="Attendance already marked for this date"
        )
