import { Routes, Route } from 'react-router-dom'

import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Employees from '../pages/Employees'
import Departments from '../pages/Departments'
import Attendance from '../pages/Attendance'
import Settings from '../pages/Settings'

import DashboardLayout from '../components/layout/DashboardLayout'

function AppRoutes() {
  return (
    <Routes>
      <Route path='/' element={<Login />} />

      <Route path='/dashboard' element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path='employees' element={<Employees />} />
        <Route path='departments' element={<Departments />} />
        <Route path='attendance' element={<Attendance />} />
        <Route path='settings' element={<Settings />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes