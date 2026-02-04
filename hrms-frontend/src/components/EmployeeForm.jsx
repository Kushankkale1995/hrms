import { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";
import { addEmployee } from "../api/employeeApi";
import { useRefresh } from "../context/RefreshContext";

export default function EmployeeForm({ refresh }) {
  const { trigger } = useRefresh();

  const initial = {
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  };

  const [form, setForm] = useState(initial);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    try {
      await addEmployee(form);
      alert("Employee added ✅");
      setForm(initial); // clear inputs after success
      trigger(); // notify other pages (attendance) to refresh
      if (refresh) refresh();
    } catch (err) {
      const msg = err?.response?.data?.detail || err.message || "Failed to add";
      alert(msg);
    }
  };

  return (
    <Stack spacing={2} width={350}>
      <TextField label="Employee ID" name="employee_id" id="employee-id" autoComplete="off" value={form.employee_id} onChange={handleChange} />

      <TextField label="Full Name" autoComplete="name" id="full-name" name="full_name" value={form.full_name} onChange={handleChange} />

      <TextField label="Email" name="email" id="email" autoComplete="email" value={form.email} onChange={handleChange} />

      <TextField label="Department" id="department" autoComplete="organization" name="department" value={form.department} onChange={handleChange} />
      <Button variant="contained" onClick={submit} disabled={!form.employee_id || !form.full_name}>Add Employee</Button>
    </Stack>
  );
} 
