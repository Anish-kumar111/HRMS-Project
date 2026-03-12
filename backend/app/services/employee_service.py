from sqlalchemy.orm import Session
from app.models.employee import Employee
from app.models.attendance import Attendance
from fastapi import HTTPException
from app.schemas.employee_schema import EmployeeCreate, EmployeeUpdate

def create_employee(db: Session, employee: EmployeeCreate):

    db_employee = Employee(**employee.dict())

    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)

    return db_employee




def update_employee(
    db: Session,
    employee_id: int,
    data: EmployeeUpdate
):

    employee = (
        db.query(Employee)
        .filter(Employee.id == employee_id)
        .first()
    )

    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    employee.full_name = data.full_name
    employee.email = data.email
    employee.department = data.department

    db.commit()
    db.refresh(employee)

    return employee



# def get_all_employees(db: Session, page: int = 1, limit: int = 10):

#     offset = (page - 1) * limit

#     employees = (
#         db.query(Employee)
#         .offset(offset)
#         .limit(limit)
#         .all()
#     )

#     total = db.query(Employee).count()

#     return {
#         "data": employees,
#         "total": total,
#         "page": page,
#         "limit": limit
#     }

from sqlalchemy import func

def get_all_employees(db: Session, page: int = 1, limit: int = 10):

    offset = (page - 1) * limit

    query = (
        db.query(
            Employee.id,
            Employee.employee_id,
            Employee.full_name,
            Employee.email,
            Employee.department,
            func.count(Attendance.id).label("present_days")
        )
        .outerjoin(
            Attendance,
            (Attendance.employee_id == Employee.id) &
            (Attendance.status == "Present")
        )
        .group_by(Employee.id)
    )

    total = db.query(Employee).count()

    employees = (
        query
        .offset(offset)
        .limit(limit)
        .all()
    )

    data = [
        {
            "id": e.id,
            "employee_id": e.employee_id,
            "full_name": e.full_name,
            "email": e.email,
            "department": e.department,
            "present_days": e.present_days
        }
        for e in employees
    ]

    return {
        "data": data,
        "total": total,
        "page": page,
        "limit": limit
    }



def delete_employee(db: Session, employee_id: int):

    employee = db.query(Employee).filter(Employee.id == employee_id).first()

    if employee:
        db.delete(employee)
        db.commit()
