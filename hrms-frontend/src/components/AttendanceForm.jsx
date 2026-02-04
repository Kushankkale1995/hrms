import { useEffect, useState } from "react";
import { TextField, Button, MenuItem, Stack } from "@mui/material";
import { markAttendance } from "../api/attendanceApi";
import { getEmployees } from "../api/employeeApi";
import { useRefresh } from "../context/RefreshContext";

export default function AttendanceForm({ refresh }) {
  const { trigger } = useRefresh();
  const initial = { employee_id: "", date: "", status: "" };
  const [employees, setEmployees] = useState([]);
  const [data, setData] = useState(initial);

  useEffect(() => {
    getEmployees().then((res) => setEmployees(res.data));
  }, []);

  const submit = async () => {
    try {
      await markAttendance(data);
      alert("Attendance marked ✅");
      setData(initial); // clear form
      trigger(); // notify other pages to refresh
      if (refresh) refresh();
    } catch (err) {
      const msg = err?.response?.data?.detail || err.message || "Failed to mark";
      alert(msg);
    }
  };

  const disabled = !data.employee_id || !data.date || !data.status;

  return (
    <Stack spacing={2} width={350}>
      <TextField
        select
        label="Employee"
        value={data.employee_id}
        onChange={(e) => setData({ ...data, employee_id: e.target.value })}
      >
        {employees.map((emp) => (
          <MenuItem key={emp.employee_id} value={emp.employee_id}>
            {emp.full_name}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        type="date"
        value={data.date}
        onChange={(e) => setData({ ...data, date: e.target.value })}
      />

      <TextField
        select
        label="Status"
        value={data.status}
        onChange={(e) => setData({ ...data, status: e.target.value })}
      >
        <MenuItem value="Present">Present</MenuItem>
        <MenuItem value="Absent">Absent</MenuItem>
      </TextField>

      <Button variant="contained" onClick={submit} disabled={disabled}>
        Mark Attendance
      </Button>
    </Stack>
  );
}
