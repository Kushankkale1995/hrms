import { useState } from "react";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

export default function EmployeesPage() {
  const [refresh, setRefresh] = useState(false);

  return (
    <>
      <EmployeeForm refresh={() => setRefresh(!refresh)} />
      <EmployeeList refreshFlag={refresh} onDeleted={() => setRefresh(!refresh)} />
    </>
  );
}
