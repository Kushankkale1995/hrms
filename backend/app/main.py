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
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    """Ensure DB indexes exist on startup. Fail fast if DB is unreachable so the platform can detect unhealthy deploys."""
    try:
        # unique employee id and email
        await db.employees.create_index("employee_id", unique=True)
        await db.employees.create_index("email", unique=True)
        # unique attendance per employee+date
        await db.attendances.create_index([("employee_id", 1), ("date", 1)], unique=True)
        logger.info("Indexes ensured")
    except Exception:
        logger.exception("Error creating indexes during startup; failing fast to surface the problem")
        # Re-raise so the process exits and the platform (Render) can restart or mark the deployment as failed.
        raise

@app.get("/")
async def root():
    return {"message": "HRMS Lite API"}

@app.get("/healthz")
async def healthz():
    """Health endpoint that checks MongoDB connectivity."""
    try:
        # 'ping' command will raise if DB is not reachable
        await db.command("ping")
        return {"status": "ok"}
    except Exception as e:
        logger.exception("Health check failed")
        from starlette.responses import JSONResponse

        return JSONResponse({"status": "error", "detail": str(e)}, status_code=503)

app.include_router(employee.router)
app.include_router(attendance.router)
