// components/AdminDashboard.js
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (view) => {
    navigate(`/admin-dashboard/${view}`);
  };

  return (
    <div className="admin-dashboard">
      <Navbar /> {/* Navbar outside the dashboard-content */}

      <div className="dashboard-content">
        <Sidebar currentView={location.pathname.split('/')[2]} setCurrentView={handleNavigation} />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;