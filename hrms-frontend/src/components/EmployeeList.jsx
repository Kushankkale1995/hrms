import { useEffect, useState } from "react";
import { getEmployees, deleteEmployee } from "../api/employeeApi";
import { Button } from "@mui/material";
import { useRefresh } from "../context/RefreshContext";

export default function EmployeeList({ refreshFlag, onDeleted }) {
  const [employees, setEmployees] = useState([]);
  const { trigger } = useRefresh();

  const load = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    load();
  }, [refreshFlag]);

  const handleDelete = async (id) => {
    const ok = window.confirm("Delete employee? This will remove the employee and their attendance records. Continue?");
    if (!ok) return;
    try {
      await deleteEmployee(id);
      // reload list after delete
      await load();
      if (onDeleted) onDeleted();
      trigger(); // notify other pages (attendance) to refresh
      alert("Employee deleted ✅");
    } catch (err) {
      const msg = err?.response?.data?.detail || err.message || "Delete failed";
      alert(msg);
    }
  };

  return (
    <div>
      <h3>Employee List</h3>
      {employees.length === 0 && <div>No employees</div>}
      {employees.map(emp => (
        <div key={emp.employee_id} style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
          <div style={{flex: 1}}>{emp.full_name} ({emp.department})</div>
          <Button color="error" onClick={() => handleDelete(emp.employee_id)}>
            Delete
          </Button>
        </div>
      ))}
    </div>
  );
} 
