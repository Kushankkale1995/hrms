import { useState } from "react";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceList from "../components/AttendanceList";

export default function AttendancePage() {
  const [refresh, setRefresh] = useState(false);
  const triggerRefresh = () => setRefresh((s) => !s);

  return (
    <>
      <AttendanceForm refresh={triggerRefresh} />
      <AttendanceList refreshFlag={refresh} />
    </>
  );
}
