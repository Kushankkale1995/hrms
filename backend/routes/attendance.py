from fastapi import APIRouter, HTTPException
from models import attendance as att_model
from utils.validators import validate_status
from schemas.attendance import AttendanceCreate
from app.database import db

router = APIRouter(prefix="/attendance", tags=["Attendance"])

@router.post("/")
async def mark_attendance(data: AttendanceCreate):
    if not validate_status(data.status):
        raise HTTPException(status_code=400, detail="Invalid status")

    date_str = str(data.date)
    if await att_model.find_attendance(data.employee_id, date_str):
        raise HTTPException(status_code=400, detail="Attendance already marked for this date")

    record = {"employee_id": data.employee_id, "date": date_str, "status": data.status}
    await att_model.mark_attendance(record)
    return {"message": "Attendance marked"}

@router.get("/")
async def list_all_attendance():
    try:
        # Use to_list to fetch documents directly and avoid async-for cursor edge cases
        records = await db.attendances.find({}, {"_id": 0}).to_list(length=1000)
        return records
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{employee_id}/{date}")
async def delete_attendance_for_date(employee_id: str, date: str):
    try:
        res = await db.attendances.delete_one({"employee_id": employee_id, "date": date})
        if res.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Attendance record not found")
        return {"message": "Attendance deleted"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{employee_id}")
async def get_attendance(employee_id: str):
    try:
        return await att_model.get_attendance(employee_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
