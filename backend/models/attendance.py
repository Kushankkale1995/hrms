from typing import List, Optional
from app.database import db

async def mark_attendance(record: dict):
    await db.attendances.insert_one(record)

async def find_attendance(employee_id: str, date_str: str) -> Optional[dict]:
    return await db.attendances.find_one({"employee_id": employee_id, "date": date_str})

async def get_attendance(employee_id: str) -> List[dict]:
    return await db.attendances.find({"employee_id": employee_id}, {"_id": 0}).to_list(length=1000)
