import EmployeeTable from "./StatusBadge";

function EmployeeCard({ employee }) {

  return (

    <div className="employee-card">

      <h3>{employee.name}</h3>

      <p>{employee.role}</p>

      <p>{employee.department}</p>

      <p>{employee.email}</p>

      <EmployeeTable status={employee.status} />

    </div>

  );

}

export default EmployeeCard;