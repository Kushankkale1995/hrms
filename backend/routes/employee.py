from fastapi import APIRouter, HTTPException
from models import employee as emp_model
from utils.validators import validate_employee_id
from schemas.employee import EmployeeCreate

router = APIRouter(prefix="/employees", tags=["Employees"])

@router.post("/")
async def create_employee(emp: EmployeeCreate):
    if not validate_employee_id(emp.employee_id):
        raise HTTPException(status_code=400, detail="Invalid employee_id format")

    if await emp_model.get_employee_by_id(emp.employee_id):
        raise HTTPException(status_code=400, detail="Employee ID already exists")

    if await emp_model.get_employee_by_email(emp.email):
        raise HTTPException(status_code=400, detail="Email already exists")

    await emp_model.create_employee(emp.dict())
    return {"message": "Employee created successfully"}

@router.get("/")
async def list_employees():
    return await emp_model.list_employees()

from app.database import db

@router.delete("/{employee_id}")
async def delete_employee(employee_id: str):
    deleted = await emp_model.delete_employee(employee_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Employee not found")

    # cascade delete attendance records for this employee
    res = await db.attendances.delete_many({"employee_id": employee_id})
    return {"message": "Employee deleted", "attendance_deleted": res.deleted_count}
