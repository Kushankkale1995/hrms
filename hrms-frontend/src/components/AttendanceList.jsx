import { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Divider,
} from "@mui/material";
import { getAttendance } from "../api/attendanceApi";
import { getEmployees } from "../api/employeeApi";
import { useRefresh } from "../context/RefreshContext";

export default function AttendanceList({ refreshFlag }) {
  const [records, setRecords] = useState([]);
  const [summary, setSummary] = useState([]);
  const { token } = useRefresh();

  useEffect(() => {
    const load = async () => {
      const [attRes, empRes] = await Promise.all([
        getAttendance(),
        getEmployees(),
      ]);

      const atts = attRes.data || [];
      const emps = empRes.data || [];
      setRecords(atts);

      const map = {};
      emps.forEach((e) => (map[e.employee_id] = e.full_name));

      const counts = {};
      atts.forEach((a) => {
        const id = a.employee_id;
        if (!counts[id]) {
          counts[id] = {
            employee_id: id,
            name: map[id] || id,
            total: 0,
            present: 0,
            absent: 0,
          };
        }
        counts[id].total += 1;
        if ((a.status || "").toLowerCase() === "present") counts[id].present += 1;
        if ((a.status || "").toLowerCase() === "absent") counts[id].absent += 1;
      });

      setSummary(Object.values(counts));
    };

    load();
  }, [refreshFlag, token]);

  return (
    <Box mt={4}>
      <Typography variant="h5" gutterBottom>
        Attendance Records
      </Typography>

      {/* ================= SUMMARY SECTION ================= */}
      <Paper elevation={2} sx={{ p: 2, mb: 4 }}>
        <Typography variant="h6" gutterBottom>
          Summary (Per Employee)
        </Typography>

        {summary.length === 0 ? (
          <Typography color="text.secondary">
            No attendance records available
          </Typography>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell><strong>Employee</strong></TableCell>
                <TableCell align="center"><strong>Total</strong></TableCell>
                <TableCell align="center"><strong>Present</strong></TableCell>
                <TableCell align="center"><strong>Absent</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {summary.map((s) => (
                <TableRow key={s.employee_id}>
                  <TableCell>{s.name}</TableCell>
                  <TableCell align="center">{s.total}</TableCell>
                  <TableCell align="center">{s.present}</TableCell>
                  <TableCell align="center">{s.absent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>

      <Divider sx={{ mb: 3 }} />

      {/* ================= ALL RECORDS TABLE ================= */}
      <Paper elevation={2} sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          All Attendance Records
        </Typography>

        {records.length === 0 ? (
          <Typography color="text.secondary">
            No attendance records found
          </Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Employee ID</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {records.map((r, i) => (
                <TableRow key={i}>
                  <TableCell>{r.employee_id}</TableCell>
                  <TableCell>{r.date}</TableCell>
                  <TableCell>{r.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
}
