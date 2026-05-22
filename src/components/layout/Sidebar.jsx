import { NavLink } from 'react-router-dom'

import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaClipboardCheck,
  FaCog,
} from 'react-icons/fa'

function Sidebar() {
  return (
    <div className='sidebar'>
      <h2>EMS</h2>

      <nav>
        <NavLink to='/dashboard'>
          <FaHome /> Dashboard
        </NavLink>

        <NavLink to='/dashboard/employees'>
          <FaUsers /> Employees
        </NavLink>

        <NavLink to='/dashboard/departments'>
          <FaBuilding /> Departments
        </NavLink>

        <NavLink to='/dashboard/attendance'>
          <FaClipboardCheck /> Attendance
        </NavLink>

        <NavLink to='/dashboard/settings'>
          <FaCog /> Settings
        </NavLink>
      </nav>
    </div>
  )
}

export default Sidebar