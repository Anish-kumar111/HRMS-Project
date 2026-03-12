from sqlalchemy.orm import Session
from app.models.attendance import Attendance
from app.schemas.attendance_schema import AttendanceCreate
from app.utils.validators import (
    validate_employee_exists,
    validate_duplicate_attendance
)
from fastapi import HTTPException

from sqlalchemy import desc


from datetime import date
import calendar


from app.models.employee import Employee


def get_employee_pk(db: Session, employee_code: str):

    employee = (
        db.query(Employee)
        .filter(Employee.employee_id == employee_code)
        .first()
    )

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee.id



def mark_attendance(db: Session, attendance: AttendanceCreate):

    validate_employee_exists(db, attendance.employee_id)

    validate_duplicate_attendance(
        db,
        attendance.employee_id,
        attendance.date
    )

    record = Attendance(
        employee_id=attendance.employee_id,
        date=attendance.date,
        status=attendance.status
    )

    db.add(record)
    db.commit()
    db.refresh(record)

    return record

# def get_attendance(
#     db: Session,
#     employee_id: str | None = None,
#     page: int = 1,
#     limit: int = 10
# ):

#     offset = (page - 1) * limit

#     query = (
#         db.query(
#             Attendance.id,
#             Attendance.date,
#             Attendance.status,
#             Employee.employee_id,
#             Employee.full_name,
#             Employee.department
#         )
#         .join(Employee, Attendance.employee_id == Employee.id)
#     )

#     if employee_id:
#         query = query.filter(Employee.employee_id == employee_id)

#     total = query.count()

#     records = (
#         query
#         .order_by(Attendance.date.desc())
#         .offset(offset)
#         .limit(limit)
#         .all()
#     )

#     data = [
#         {
#             "id": r.id,
#             "date": r.date,
#             "status": r.status,
#             "employee_id": r.employee_id,
#             "full_name": r.full_name,
#             "department": r.department
#         }
#         for r in records
#     ]

#     return {
#         "data": data,
#         "total": total,
#         "page": page,
#         "limit": limit
#     }

def get_attendance(
    db: Session,
    employee_id: str | None = None,
    start_date: date | None = None,
    end_date: date | None = None,
    page: int = 1,
    limit: int = 10
):

    offset = (page - 1) * limit

    query = (
        db.query(
            Attendance.id,
            Attendance.date,
            Attendance.status,
            Employee.employee_id,
            Employee.full_name,
            Employee.department
        )
        .join(Employee, Attendance.employee_id == Employee.id)
    )

    if start_date and end_date and start_date > end_date:
        raise HTTPException(
            status_code=400,
            detail="start_date cannot be greater than end_date"
        )


    if start_date and end_date:
        query = query.filter(
        Attendance.date.between(start_date, end_date)
    )
    elif start_date:
        query = query.filter(Attendance.date >= start_date)
    elif end_date:
        query = query.filter(Attendance.date <= end_date)

    if employee_id:
        query = query.filter(Employee.employee_id == employee_id)

    total = query.count()

    records = (
        query
        .order_by(Attendance.date.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    data = [
        {
            "id": r.id,
            "date": r.date,
            "status": r.status,
            "employee_id": r.employee_id,
            "full_name": r.full_name,
            "department": r.department
        }
        for r in records
    ]

    return {
        "data": data,
        "total": total,
        "page": page,
        "limit": limit
    }

def get_attendance_by_employee(
    db: Session,
    employee_id: str,
    page: int = 1,
    limit: int = 10
):

    employee_pk = get_employee_pk(db, employee_id)

    offset = (page - 1) * limit

    records = (
        db.query(Attendance)
        .filter(Attendance.employee_id == employee_pk)
        .order_by(Attendance.date.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    total = (
        db.query(Attendance)
        .filter(Attendance.employee_id == employee_pk)
        .count()
    )

    return {
        "data": records,
        "total": total,
        "page": page,
        "limit": limit
    }
def get_current_month_attendance(
    db: Session,
    employee_id: str
):

    employee_pk = get_employee_pk(db, employee_id)

    today = date.today()

    start_date = date(today.year, today.month, 1)

    last_day = calendar.monthrange(today.year, today.month)[1]

    end_date = date(today.year, today.month, last_day)

    records = (
        db.query(Attendance)
        .filter(
            Attendance.employee_id == employee_pk,
            Attendance.date >= start_date,
            Attendance.date <= end_date
        )
        .all()
    )

    return records


# def get_attendance_by_employee(
#     db: Session,
#     employee_id: str,
#     page: int = 1,
#     limit: int = 10
# ):

#     offset = (page - 1) * limit

#     records = (
#         db.query(Attendance)
#         .filter(Attendance.employee_id == employee_id)
#         .order_by(Attendance.date.desc())
#         .offset(offset)
#         .limit(limit)
#         .all()
#     )

#     total = (
#         db.query(Attendance)
#         .filter(Attendance.employee_id == employee_id)
#         .count()
#     )

#     return {
#         "data": records,
#         "total": total,
#         "page": page,
#         "limit": limit
#     }

def get_current_month_attendance(
    db: Session,
    employee_id: int
):

    today = date.today()

    start_date = date(today.year, today.month, 1)

    last_day = calendar.monthrange(today.year, today.month)[1]

    end_date = date(today.year, today.month, last_day)

    records = (
        db.query(Attendance)
        .filter(
            Attendance.employee_id == employee_id,
            Attendance.date >= start_date,
            Attendance.date <= end_date
        )
        .all()
    )

    return records



# def get_employee_attendance(db: Session, employee_id: int):

#     validate_employee_exists(db, employee_id)

#     records = (
#         db.query(Attendance)
#         .filter(Attendance.employee_id == employee_id)
#         .all()
#     )

#     return records





# def get_all_attendance(db: Session):

#     return db.query(Attendance).all()
