from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import uvicorn

from app.api.v1 import employee_routes, attendance_routes, dashboard_routes
from app.core.db import Base, engine

prefix = "/api/v1"

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="HRMS Lite API",
    version="1.0.0",
    description="Lightweight HRMS API for employee and attendance management"
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers

app.include_router(
    dashboard_routes.router,
    prefix=f'{prefix}/dashboard',

)

app.include_router(
    employee_routes.router,
   prefix=f'{prefix}/employees',
)

app.include_router(
    attendance_routes.router,
    prefix=f'{prefix}/attendance',

)


# Entry point to run the app
if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=5000,
        reload=True
    )
