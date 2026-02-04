from typing import List, Optional
from app.database import db

async def create_employee(doc: dict):
    await db.employees.insert_one(doc)

async def get_employee_by_id(employee_id: str) -> Optional[dict]:
    return await db.employees.find_one({"employee_id": employee_id}, {"_id": 0})

async def get_employee_by_email(email: str) -> Optional[dict]:
    return await db.employees.find_one({"email": email}, {"_id": 0})

async def delete_employee(employee_id: str) -> bool:
    res = await db.employees.delete_one({"employee_id": employee_id})
    return res.deleted_count > 0

async def list_employees() -> List[dict]:
    # Return list directly to avoid async generator issues in some test environments
    return await db.employees.find({}, {"_id": 0}).to_list(length=1000)
