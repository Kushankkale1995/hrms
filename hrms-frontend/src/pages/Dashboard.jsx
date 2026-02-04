import { useEffect, useState } from "react";
import { getEmployees } from "../api/employeeApi";
import { getAttendance } from "../api/attendanceApi";

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    getEmployees().then(res => setEmployees(res.data));
    getAttendance().then(res => setAttendance(res.data));
  }, []);

  return (
    <div>
      <h2>HRMS Dashboard</h2>
      <p>Total Employees: {employees.length}</p>
      <p>Total Attendance Records: {attendance.length}</p>
    </div>
  );
}
