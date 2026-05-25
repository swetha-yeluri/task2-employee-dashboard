function EmployeePreview({ employee }) {

  if (!employee) {

    return (
      <div className="employee-preview">
        Select Employee
      </div>
    );

  }

  return (

    <div className="employee-preview">

      <h2>{employee.name}</h2>

      <p>{employee.role}</p>

      <p>{employee.department}</p>

      <p>{employee.email}</p>

      <p>{employee.status}</p>

    </div>

  );

}

export default EmployeePreview;