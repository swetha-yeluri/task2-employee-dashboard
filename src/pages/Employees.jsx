import { useEffect, useState } from "react";
import axios from "axios";

function Employees() {

  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8000/api/v1/employees"
      );

      setEmployees(response.data.employees);
      setFilteredEmployees(response.data.employees);

      setLoading(false);

    } catch (err) {

      setError("Failed to fetch employees");
      setLoading(false);

    }

  };

  useEffect(() => {

    let filtered = employees;

    if (search) {

      filtered = filtered.filter((employee) =>
        `${employee.first_name} ${employee.last_name}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );

    }

    if (department) {

      filtered = filtered.filter(
        (employee) => employee.department === department
      );

    }

    setFilteredEmployees(filtered);

  }, [search, department, employees]);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  return (

    <div style={{ padding: "20px" }}>

      <h1>Employee Dashboard</h1>

      <input
        type="text"
        placeholder="Search employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px",
          marginRight: "10px",
          marginBottom: "20px",
        }}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
        }}
      >

        <option value="">All Departments</option>

        <option value="Engineering">Engineering</option>

        <option value="Human Resources">Human Resources</option>

        <option value="Finance">Finance</option>

        <option value="Marketing">Marketing</option>

        <option value="Design">Design</option>

        <option value="Sales">Sales</option>

      </select>

      {filteredEmployees.map((employee) => (

        <div
          key={employee.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "10px",
          }}
        >

          <h2>
            {employee.first_name} {employee.last_name}
          </h2>

          <p>{employee.email}</p>

          <p>{employee.department}</p>

          <p>{employee.designation}</p>

          <p>{employee.status}</p>

        </div>

      ))}

    </div>

  );

}

export default Employees;