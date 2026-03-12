from pydantic import BaseModel

class DashboardSummary(BaseModel):

    total_employees: int
    present_today: int
    absent_today: int
    total_attendance_records: int