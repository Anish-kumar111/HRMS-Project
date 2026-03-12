from pydantic import BaseModel, EmailStr, ConfigDict

class EmployeeCreate(BaseModel):
    employee_id: str
    full_name: str
    email: EmailStr
    department: str


class EmployeeResponse(BaseModel):
    id: int
    employee_id: str
    full_name: str
    email: str
    department: str

    model_config = ConfigDict(from_attributes=True)

class EmployeeUpdate(BaseModel):
    full_name: str
    email: EmailStr
    department: str
