# HRMS Lite Backend

Run locally:

1. Create and activate virtual env

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

2. Install deps

```
pip install -r requirements.txt
```

3. Start MongoDB locally (default URI: mongodb://localhost:27017/)
   Alternatively, set the `MONGO_URI` environment variable (for example in a local `.env` file) to point to your MongoDB instance.
4. Run the app (from `backend` folder):

```
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Endpoints:

- POST /employees
- GET /employees
- DELETE /employees/{employee_id}
- POST /attendance
- GET /attendance
- GET /attendance/{employee_id}
- DELETE /attendance/{employee_id}/{date}

Notes:

- Deleting an employee cascades to delete their attendance records.
- Indexes are created on startup to enforce uniqueness (employee_id, email, attendance per employee+date).
