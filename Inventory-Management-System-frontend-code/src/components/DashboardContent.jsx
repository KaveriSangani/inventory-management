// components/DashboardContent.jsx
import React, { useState } from 'react';
import Modal from './Modal';
import ReportsModal from './ProductReport'; // Ensure correct import path
import GraphicalViewModal from './GraphicalViewModal'; // Import the new modal
import ExpiredProductsModal from './ExpiredProductsModal'; // Import the expired products modal
import './DashboardContent.css'; // Import the CSS file

const DashboardContent = () => {
  const [showReportsModal, setShowReportsModal] = useState(false);
  const [showGraphicalViewModal, setShowGraphicalViewModal] = useState(false); // State for the graphical view modal
  const [showExpiredProductsModal, setShowExpiredProductsModal] = useState(false); // State for the expired products modal

  return (
    <div className="dashboard-content1">
   
   <div className="reports">
  <button onClick={() => setShowReportsModal(true)}>
    <span>Product Report</span>
  </button>
  <button onClick={() => setShowGraphicalViewModal(true)}>
    <span>Graphical View of Products Quantity</span>
  </button>
  <button onClick={() => setShowExpiredProductsModal(true)}>
    <span>Expired Products</span>
  </button>
</div>


      <ReportsModal 
        isOpen={showReportsModal}
        onClose={() => setShowReportsModal(false)}
      />
      
      <GraphicalViewModal 
        isOpen={showGraphicalViewModal}
        onClose={() => setShowGraphicalViewModal(false)}
      />

      <ExpiredProductsModal 
        isOpen={showExpiredProductsModal}
        onClose={() => setShowExpiredProductsModal(false)}
      />
    </div>
  );
};

export default DashboardContent;