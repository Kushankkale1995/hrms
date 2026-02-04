from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

print("GET / ->", client.get('/').json())

emp = {"employee_id": "E999","full_name":"Test User","email":"test999@example.com","department":"QA"}
resp = client.post('/employees', json=emp)
print('POST /employees', resp.status_code, resp.json())

resp = client.get('/employees')
print('GET /employees', resp.status_code, resp.json())

attendance = {"employee_id":"E999","date":"2026-02-04","status":"Present"}
resp = client.post('/attendance', json=attendance)
print('POST /attendance', resp.status_code, resp.json())

resp = client.get('/attendance/E999')
print('GET /attendance/E999', resp.status_code, resp.json())
