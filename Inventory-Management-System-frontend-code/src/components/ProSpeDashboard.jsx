// components/DashboardContent.jsx
import React, { useState } from 'react';
import Modal from './Modal';
import ReportsModal from './ProductReport'; // Ensure correct import path
import GraphicalViewModal from './GraphicalViewModal'; // Import the new modal
import ExpiredProductsModal from './ExpiredProductsModal'; // Import the expired products modal
import './DashboardContent.css'; // Import the CSS file

const ProSpeDashboard = () => {
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showGraphicalViewModal, setShowGraphicalViewModal] = useState(false); // State for the graphical view modal
  const [showExpiredProductsModal, setShowExpiredProductsModal] = useState(false); // State for the expired products modal

  return (
    <div className="dashboard-content1">
      <div className="dashboard-header">
        <h1>Product Specialist Dashboard</h1>
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Products</h3>
            <p>245</p>
          </div>
          <div className="stat-card">
            <h3>Low Stock Items</h3>
            <p>15</p>
          </div>
          <div className="stat-card">
            <h3>Expired Products</h3>
            <p>3</p>
          </div>
        </div>
      </div>

      <div className="reports">
        <button onClick={() => setShowReportsModal(true)}>
          📄 Product Report
          <span>Generate detailed product reports</span>
        </button>
        
        <button onClick={() => setShowGraphicalViewModal(true)}>
          📊 Inventory Analytics
          <span>Visualize stock levels and trends</span>
        </button>
        
        <button onClick={() => setShowExpiredProductsModal(true)}>
          ⏳ Expiring Soon
          <span>View products nearing expiration</span>
        </button>
      </div>

      {/* Modals remain the same */}
    </div>
  );
};

export default ProSpeDashboard;