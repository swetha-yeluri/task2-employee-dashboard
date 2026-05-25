function FilterDropdown({
  department,
  setDepartment
}) {

  return (

    <select
      value={department}
      onChange={(e) =>
        setDepartment(e.target.value)
      }
    >

      <option value="">
        All Departments
      </option>

      <option value="Frontend">
        Frontend
      </option>

      <option value="Backend">
        Backend
      </option>

      <option value="HR">
        HR
      </option>

      <option value="Testing">
        Testing
      </option>

    </select>

  );

}

export default FilterDropdown;