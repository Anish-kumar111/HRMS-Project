# HRMS Lite – Full Stack Application

## Overview

HRMS Lite is a lightweight **Human Resource Management System** designed to manage employee records and track daily attendance.
This project demonstrates **full-stack development skills** including backend API design, database modeling, frontend UI development, and deployment readiness.

The system simulates a basic internal HR admin tool where an administrator can:

* Manage employee records
* Track and monitor employee attendance
* View attendance analytics through a dashboard
* Access employee attendance history with filtering and pagination

The application focuses on **clean architecture, modular code, and a professional UI**.

---

# Live Application

**Frontend URL:**
`<your-frontend-url>`

**Backend API URL:**
`<your-backend-url>`

**GitHub Repository:**
`<your-github-repo-url>`

---

# Tech Stack

## Frontend

* React
* TypeScript
* Tailwind CSS
* React Router
* Axios

## Backend

* Python
* FastAPI
* SQLAlchemy ORM
* Pydantic
* PostgreSQL

## Deployment

* Backend: `<Render / Railway / Fly.io / other>`
* Frontend: `<Vercel / Netlify / other>`

---

# Features

## Employee Management

Admin can:

* Add a new employee
* View all employees
* Update employee details
* Delete employees
* Paginate employee list

Employee fields:

* Employee ID (unique)
* Full Name
* Email
* Department

---

## Attendance Management

Admin can:

* Mark attendance for employees
* Toggle attendance from calendar view
* View attendance history
* Filter attendance records
* Paginate attendance records

Attendance fields:

* Employee ID
* Date
* Status (Present / Absent)

---

# Dashboard Summary

The dashboard displays key HR statistics:

* Total Employees
* Present Today
* Absent Today
* Total Attendance Records

These statistics help admins quickly understand workforce availability.

---

# Attendance Calendar

Each employee has a **calendar-based attendance view** where:

* Present days are highlighted in **green**
* Absent days are highlighted in **red**
* Clicking on an empty day allows marking attendance
* Clicking an existing record toggles status

This provides a **visual overview of monthly attendance**.

---

# Filtering & Pagination

Attendance records support:

* Employee ID filtering
* Date range filtering (Start Date → End Date)
* Server-side pagination

This ensures scalability for larger datasets.

---

# Project Structure

```
project-root
│
├── backend
│   │
│   ├── app
│   │   ├── main.py
│   │   ├── database.py
│   │   │
│   │   ├── models
│   │   │   ├── employee.py
│   │   │   └── attendance.py
│   │   │
│   │   ├── schemas
│   │   │   ├── employee_schema.py
│   │   │   └── attendance_schema.py
│   │   │
│   │   ├── routes
│   │   │   ├── employee_routes.py
│   │   │   ├── attendance_routes.py
│   │   │   └── dashboard_routes.py
│   │   │
│   │   ├── services
│   │   │   ├── employee_service.py
│   │   │   └── attendance_service.py
│   │   │
│   │   └── validators
│   │       └── validators.py
│   │
│   └── requirements.txt
│
├── frontend
│   │
│   ├── src
│   │   │
│   │   ├── api
│   │   │   ├── employeeAPI.ts
│   │   │   ├── attendanceAPI.ts
│   │   │   └── dashboardAPI.ts
│   │   │
│   │   ├── components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Pagination.tsx
│   │   │   ├── EmployeeForm.tsx
│   │   │   ├── AttendanceCalendar.tsx
│   │   │   └── DashboardCards.tsx
│   │   │
│   │   ├── pages
│   │   │   ├── EmployeesPage.tsx
│   │   │   └── AttendancePage.tsx
│   │   │
│   │   ├── types
│   │   │   └── dashboard.ts
│   │   │
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   └── package.json
│
└── README.md
```

---

# API Endpoints

## Employees

| Method | Endpoint          | Description                |
| ------ | ----------------- | -------------------------- |
| GET    | `/employees`      | List employees (paginated) |
| POST   | `/employees`      | Create employee            |
| PUT    | `/employees/{id}` | Update employee            |
| DELETE | `/employees/{id}` | Delete employee            |

---

## Attendance

| Method | Endpoint                                  | Description             |
| ------ | ----------------------------------------- | ----------------------- |
| POST   | `/attendance`                             | Mark attendance         |
| GET    | `/attendance`                             | Get attendance records  |
| GET    | `/attendance/{employee_id}`               | Get employee attendance |
| GET    | `/attendance/current-month/{employee_id}` | Get monthly attendance  |

Supports filters:

```
/attendance?employee_id=EMP001
/attendance?start_date=2026-03-01&end_date=2026-03-10
```

---

## Dashboard

| Method | Endpoint             | Description              |
| ------ | -------------------- | ------------------------ |
| GET    | `/dashboard/summary` | Get dashboard statistics |

Response example:

```json
{
  "total_employees": 20,
  "present_today": 15,
  "absent_today": 5,
  "total_attendance_records": 320
}
```

---

# Running the Project Locally

## Backend Setup

Install dependencies:

```
pip install -r requirements.txt
```

Run the server:

```
uvicorn app.main:app --reload
```

Backend runs at:

```
http://localhost:8000
```

Swagger docs:

```
http://localhost:8000/docs
```

---

## Frontend Setup

Install dependencies:

```
npm install
```

Run development server:

```
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# Database

The application uses **PostgreSQL**.

Example connection string:

```
postgresql://username:password@localhost:5432/hrms
```

Tables:

* employees
* attendance

Relationships:

```
Employee (1) ---- (Many) Attendance
```

---

# Validation

Server-side validations include:

* Required fields
* Valid email format
* Duplicate employee prevention
* Duplicate attendance prevention (same employee + date)

---

# Assumptions

* The system assumes a **single admin user**
* Authentication is **not implemented**
* Attendance is marked **once per employee per day**

---

# Possible Improvements

Future enhancements could include:

* Authentication & role management
* Department management
* Leave management
* Payroll module
* Attendance analytics
* Export reports (CSV / Excel)
* Charts for attendance trends

---

# Conclusion

This project demonstrates a **clean full-stack architecture** using modern tools and best practices.
It focuses on **maintainable code structure, scalable APIs, and a professional user interface**, simulating a realistic internal HR management tool.
