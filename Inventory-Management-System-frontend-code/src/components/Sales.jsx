import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Sales.css'; // Ensure this CSS file is created for styling

const Sales = () => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedBill, setSelectedBill] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchBills = async (useDates = false) => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      let url = 'http://localhost:8092/api/bills';
      
      if (useDates && startDate && endDate) {
        url = `http://localhost:8092/api/bills/byDate?startDate=${startDate}&endDate=${endDate}`;
      }

      const response = await axios.get(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      setBills(response.data);
    } catch (error) {
      setError('Error fetching bills. Please try again later.');
      console.error('Error fetching bills:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills(); // Initial fetch without date filter
  }, []);

  const handleBillClick = async (billNumber) => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`http://localhost:8092/api/bills/${billNumber}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const billData = response.data;
      setSelectedBill(billData);
      setIsModalOpen(true);
    } catch (error) {
      console.error('Error retrieving bill:', error);
      alert('Error retrieving bill. Please try again.');
    }
  };

  return (
    <div className="sales">
      <h2>Sales</h2>
      <div className="date-filter">
        <input 
          type="date" 
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
        <span> to </span>
        <input 
          type="date" 
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
        <button 
          onClick={() => fetchBills(true)}
          className="filter-button"
        >
          Filter
        </button>
        <button 
          onClick={() => {
            setStartDate('');
            setEndDate('');
            fetchBills();
          }}
          className="clear-button"
        >
          Clear
        </button>
      </div>

      {loading && <p>Loading bills...</p>}
      {error && <p className="error-message">{error}</p>}
      
      {bills.length > 0 ? (
        <table className="bills-table">
          <thead>
            <tr>
              <th>Bill Number</th>
              <th>Date</th>
              <th>Customer Name</th>
              <th>Total Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bills.map(bill => (
              <tr key={bill.billNumber}>
                <td>{bill.billNumber}</td>
                <td className='date'>{new Date(bill.date).toLocaleDateString()}</td>
                <td>{bill.customerName}</td>
                <td>₹{bill.total}</td>
                <td>
                  <button 
                    onClick={() => handleBillClick(bill.billNumber)}
                    className="bill-button"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No bills found.</p>
      )}

      {isModalOpen && selectedBill && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="bill-header">
              <h3>INVOICE</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="close-button"
              >
                &times;
              </button>
            </div>
            
            <div className="bill-info">
              <div className="bill-meta">
                <p><strong>Bill Number:</strong> {selectedBill.billNumber}</p>
                <p className="date"><strong>Date:</strong> {new Date(selectedBill.date).toLocaleDateString()}</p>
              </div>
              
              <div className="customer-info">
                <p><strong>Name:</strong> {selectedBill.customerName}</p>
                <p><strong>Phone:</strong> {selectedBill.customerPhone}</p>
                <p><strong>Address:</strong> {selectedBill.customerAddress}</p>
              </div>
            </div>

            <table className="items-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Unit Price</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {selectedBill.items.map((item, index) => (
                  <tr key={index}>
                    <td>{item.pname}</td>
                    <td>{item.quantity}</td>
                    <td>₹{item.pprice}</td>
                    <td>₹{item.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="total-section">
              <h4>Grand Total: ₹{selectedBill.total}</h4>
            </div>

            <div className="thank-you">
              <p>Thank you for your purchase!</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;