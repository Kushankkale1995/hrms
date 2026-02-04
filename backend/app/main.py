from fastapi import FastAPI
from routes import employee, attendance
from fastapi.middleware.cors import CORSMiddleware
from app.database import db
import logging

logger = logging.getLogger("uvicorn.error")

app = FastAPI(title="HRMS Lite")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    """Ensure DB indexes exist on startup."""
    try:
        # unique employee id and email
        await db.employees.create_index("employee_id", unique=True)
        await db.employees.create_index("email", unique=True)
        # unique attendance per employee+date
        await db.attendances.create_index([("employee_id", 1), ("date", 1)], unique=True)
        logger.info("Indexes ensured")
    except Exception as e:
        logger.error("Error creating indexes: %s", e)

@app.get("/")
async def root():
    return {"message": "HRMS Lite API", "status": "Backend is running!"}

app.include_router(employee.router)
app.include_router(attendance.router)
