// components/ReportsModal.jsx
import React, { useState, useEffect } from 'react';
import Modal from './Modal';
import './ProductReport.css';

const ReportsModal = ({ isOpen, onClose }) => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const calculateProfitLoss = (product) => {
    const totalPrice = product.pprice - (product.pprice * (product.discount || 0)) / 100;
    return totalPrice - product.purprice;
  };

  const calculateTotals = () => {
    return products.reduce((acc, product) => {
      const totalPrice = product.pprice - (product.pprice * (product.discount || 0)) / 100;
      const profitLoss = totalPrice - (product.purprice || 0);
      
      return {
        totalCost: acc.totalCost + (product.purprice || 0),
        totalSelling: acc.totalSelling + (product.pprice || 0),
        totalRevenue: acc.totalRevenue + totalPrice,
        totalProfitLoss: acc.totalProfitLoss + profitLoss
      };
    }, { totalCost: 0, totalSelling: 0, totalRevenue: 0, totalProfitLoss: 0 });
  };

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) throw new Error('Authentication token missing');

      const response = await fetch('http://localhost:8092/api/products', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        credentials: 'include'
      });

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
        return;
      }

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setProducts(data);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) fetchProducts();
  }, [isOpen]);

  // Calculate totals once per render
  const totals = calculateTotals();

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="modal-content report-modal">
        <div className="modal-header">
          <h2>Product Report</h2>
        </div>

        {isLoading ? (
          <div className="loading">⏳ Loading products...</div>
        ) : error ? (
          <div className="error">❌ Error: {error}</div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>PIN</th>
                  <th>Product Name</th>
                  <th>Cost</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Total</th>
                  <th>P/L</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const profitLoss = calculateProfitLoss(product);
                  const isProfit = profitLoss >= 0;
                  
                  return (
                    <tr 
                      key={product.pid}
                      className={`${isProfit ? 'profit-row' : 'loss-row'} fade-in`}
                    >
                      <td>{product.pid}</td>
                      <td>{product.productPin}</td>
                      <td>{product.pname}</td>
                      <td>${(product.purprice || 0).toFixed(2)}</td>
                      <td>${(product.pprice || 0).toFixed(2)}</td>
                      <td>{product.discount}%</td>
                      <td>
                        ${(
                          (product.pprice || 0) - 
                          ((product.pprice || 0) * (product.discount || 0)) / 100
                        ).toFixed(2)}
                      </td>
                      <td>
                        <span className={isProfit ? 'profit' : 'loss'}>
                          {isProfit ? '↑' : '↓'} ${Math.abs(profitLoss).toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
                
                {products.length > 0 && (
                  <tr className="summary-row">
                    <td colSpan="3" className="total-label">Grand Total</td>
                    <td>${totals.totalCost.toFixed(2)}</td>
                    <td>${totals.totalSelling.toFixed(2)}</td>
                    <td>-</td>
                    <td>${totals.totalRevenue.toFixed(2)}</td>
                    <td className={totals.totalProfitLoss >= 0 ? 'profit' : 'loss'}>
                      {totals.totalProfitLoss >= 0 ? '↑' : '↓'} 
                      ${Math.abs(totals.totalProfitLoss).toFixed(2)}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ReportsModal;