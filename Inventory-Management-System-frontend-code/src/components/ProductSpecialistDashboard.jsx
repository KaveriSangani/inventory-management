import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import './ProductSpecialistDashboard.css';
const ProductSpecialistDashboard = () => {
  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        <nav className="sidebar">
          
          <ul>
          <li>
              <Link to="/product-specialist-dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/product-specialist-dashboard/products">Manage Products</Link>
            </li>
            <li>
              <Link to="/product-specialist-dashboard/category">Manage Categories</Link>
            </li>
            <li>
              <Link to="/product-specialist-dashboard/suppliers">Manage Suppliers</Link>
            </li>
            
            <li>
  <Link to="/product-specialist-dashboard/seasonal-discounts">
    Seasonal Discounts
  </Link>
</li>
            <li>
              <Link to="/product-specialist-dashboard/emi-settings">Manage EMI Settings</Link> {/* Added EMI Settings link */}
            </li>
          </ul>
        </nav>
        
        <div className="main-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ProductSpecialistDashboard;