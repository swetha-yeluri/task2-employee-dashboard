import { useState } from "react";

import employeesData from "../data/employees.js"
import EmployeeCard from "../components/layout/employee/EmployeeCard.jsx";
import SearchBar from "../components/layout/employee/SearchBar.jsx";
import FilterDropdown from "../components/layout/employee/FilterDropdown.jsx";
import EmployeePreview from "../components/layout/employee/EmployeePreview.jsx";
import DashboardStats from "../components/layout/employee/DashboardStats.jsx";

function Employees() {

  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("");
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const filteredEmployees = employeesData.filter((employee) => {

    const matchesSearch =
      employee.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesDepartment =
      department === "" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;

  });

  return (

    <div>
        
      <h1>Employees Dashboard</h1>

      <DashboardStats />

      <div className="top-bar">

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <FilterDropdown
          department={department}
          setDepartment={setDepartment}
        />

      </div>

      <div className="employee-container">

        <div className="employee-list">

          {filteredEmployees.map((employee) => (

            <div
              key={employee.id}
              onClick={() =>
                setSelectedEmployee(employee)
              }
            >

              <EmployeeCard employee={employee} />

            </div>

          ))}

        </div>

        <EmployeePreview employee={selectedEmployee} />

      </div>

    </div>

  );

}

export default Employees;