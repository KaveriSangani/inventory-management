// components/Sidebar.js
import { useLocation, useNavigate } from 'react-router-dom';
import './Sidebar.css'; // Import the CSS file

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname.split('/')[2] || 'dashboard';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'employees', label: 'Employees' },
    { id: 'products', label: 'Products' },
    { id: 'suppliers', label: 'Suppliers' },
    { id: 'category', label: 'Categories' },
    { id: 'sales', label: 'Invoices' }
  ];

  const handleNavigation = (itemId) => {
    if (itemId === 'dashboard') {
      navigate('/admin-dashboard');
    } else {
      navigate(`/admin-dashboard/${itemId}`);
    }
  };

  return (
    <div className="sidebar">
      <ul>
        {menuItems.map((item) => (
          <li
            key={item.id}
            className={currentPath === item.id ? 'active' : ''}
            onClick={() => handleNavigation(item.id)}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;