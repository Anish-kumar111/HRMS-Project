from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.db import SessionLocal
from app.schemas.attendance_schema import AttendanceCreate
from app.services import attendance_service
from datetime import date

router = APIRouter(tags=["Attendance"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/")
def mark_attendance(
    attendance: AttendanceCreate,
    db: Session = Depends(get_db)
):

    return attendance_service.mark_attendance(db, attendance)


# @router.get("/")
# def list_attendance(
#     employee_id: str | None = None,
#     page: int = 1,
#     limit: int = 10,
#     db: Session = Depends(get_db)
# ):

#     return attendance_service.get_attendance(
#         db,
#         employee_id,
#         page,
#         limit
#     )

@router.get("/")
def list_attendance(
    employee_id: str | None = None,
    start_date: date | None = None,
    end_date: date | None = None,
    page: int = 1,
    limit: int = 10,
    db: Session = Depends(get_db)
):

    return attendance_service.get_attendance(
        db,
        employee_id,
        start_date,
        end_date,
        page,
        limit
    )





@router.get("/calendar/{employee_id}")
def get_calendar_attendance(
    employee_id: int,
    db: Session = Depends(get_db)
):

    return attendance_service.get_current_month_attendance(
        db,
        employee_id
    )
