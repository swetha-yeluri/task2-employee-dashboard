import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

function DashboardLayout() {
  return (
    <div className='dashboard-container'>
      <Sidebar />

      <div className='main-section'>
        <Navbar />

        <div className='content-area'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout