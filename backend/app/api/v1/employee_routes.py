from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.db import SessionLocal
from app.schemas.employee_schema import EmployeeCreate, EmployeeUpdate
from app.services import employee_service

router = APIRouter(tags=["Employees"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def create_employee(employee: EmployeeCreate, db: Session = Depends(get_db)):
    return employee_service.create_employee(db, employee)



@router.get("/")
def list_employees(
    page: int = 1,
    limit: int = 1,
    db: Session = Depends(get_db)
):

    return employee_service.get_all_employees(db, page, limit)


@router.post("/{employee_id}")
def update_employee(
    employee_id: int,
    data: EmployeeUpdate,
    db: Session = Depends(get_db)
):

    return employee_service.update_employee(
        db,
        employee_id,
        data
    )


@router.delete("/{employee_id}")
def delete_employee(employee_id: int, db: Session = Depends(get_db)):
    return employee_service.delete_employee(db, employee_id)
    