from pydantic import BaseModel, ConfigDict
from datetime import date
from typing import Literal


class AttendanceCreate(BaseModel):

    employee_id: int
    date: date
    status: Literal["Present", "Absent"]


class AttendanceResponse(BaseModel):

    id: int
    employee_id: int
    date: date
    status: str

    model_config = ConfigDict(from_attributes=True)




