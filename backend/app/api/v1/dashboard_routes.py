from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.db import SessionLocal
from app.schemas.dashboard_schema import DashboardSummary
from app.services import dashboard_service

router = APIRouter(tags=["Attendance"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/summary", response_model=DashboardSummary)
def dashboard_summary(db: Session = Depends(get_db)):

    return dashboard_service.get_dashboard_summary(db)