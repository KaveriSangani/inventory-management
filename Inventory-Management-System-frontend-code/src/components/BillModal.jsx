import React, { useState } from 'react';
import Modal from './Modal';
import UPIQR from './UPIQR';
import axios from 'axios';
import './BillModal.css';

const BillModal = ({ isOpen, onClose, customer, items, total, billNumber, onPrint, onSuccess  }) => {
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showQR, setShowQR] = useState(false);
  const [emiSelections, setEmiSelections] = useState({});
  const [emiDetails, setEmiDetails] = useState([]);
  const handlePaymentSelection = (method) => {
    setPaymentMethod(method);
    setShowQR(method === 'UPI');
  };

  const handleDummyPayment = async () => {
    try {
      const token = localStorage.getItem('token');

      // Prepare the bill data
      const billData = {
        billNumber, // Use the bill number from the state
        customerName: customer.name,
        customerPhone: customer.phone,
        customerAddress: customer.address,
        total,
        items: items.map(item => ({
          pname: item.pname,
          quantity: item.quantity,
          pprice: item.pprice,
          total: item.total
        })),
        paymentMethod, // Include payment method
        paymentStatus: 'PAID' // Set payment status
      };

      // Save the bill to the backend
      const response = await axios.post(
        'http://localhost:8092/api/saveBill',
        billData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.data) {
        setPaymentSuccess(true);
        alert('Payment recorded successfully! Bill saved successfully!');
        onSuccess(); 
      }
    } catch (error) {
      console.error('Payment recording failed:', error);
      alert('Error recording payment. Please try again.');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {!paymentSuccess ? (
        <div className="bill-modal">
          <div className="company-header">
            <h2>IHUB Stores</h2>
            <p>Address: Hyderabad, Telangana</p>
            <p>Phone: 999999944</p>
            <p>GSTIN: 22ABCDE1234F1Z5</p>
            <hr />
          </div>

          <div className="bill-number">
            <h3>Bill Number: {billNumber}</h3>
          </div>

          <div className="customer-details">
            <h3>Customer Details</h3>
            <div className="detail-row">
              <span>Name:</span>
              <span>{customer.name}</span>
            </div>
            <div className="detail-row">
              <span>Phone:</span>
              <span>{customer.phone}</span>
            </div>
            <div className="detail-row">
              <span>Address:</span>
              <span>{customer.address}</span>
            </div>
          </div>

          <table className="bill-items">
            <thead>
              <tr>
                <th>#</th>
                <th>Product</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, index) => (
                <tr key={item.pid}>
                  <td>{index + 1}</td>
                  <td>{item.pname}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.pprice?.toFixed(2)}</td>
                  <td>₹{item.total?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grand-total">
            <span>Grand Total:</span>
            <span>₹{total.toFixed(2)}</span>
          </div>

          <div className="payment-options">
            <button 
              className={` btn payment-btn ${paymentMethod === 'CASH' ? 'active' : ''}`}
              onClick={() => handlePaymentSelection('CASH')}
            >
              Cash Payment
            </button>
            <button 
              className={`btn payment-btn ${paymentMethod === 'UPI' ? 'active' : ''}`}
              onClick={() => handlePaymentSelection('UPI')}
            >
              UPI QR Payment
            </button>
          </div>

          {showQR && (
            <div className="qr-section">
              <UPIQR amount={total} billNumber={billNumber} />
              <div className="test-warning">
                <p>⚠️ Scan this test QR to simulate UPI payment</p>
              </div>
            </div>
          )}

          <div className="bill-actions">
            <button className="btn print-btn" onClick={onPrint}>
              Print Bill
            </button>
            <button 
              className="btn confirm-btn"
              onClick={handleDummyPayment}
              disabled={!paymentMethod}
            >
              Confirm {paymentMethod} Payment
            </button>
          </div>
        </div>
      ) : (
        <div className="payment-success">
          <h3>🎉 Payment Successful!</h3>
          <div className="payment-details">
            <p>Transaction ID: {billNumber}</p>
            <p>Payment Method: {paymentMethod}</p>
            <p>Amount Paid: ₹{total.toFixed(2)}</p>
          </div>
          <button className="btn close-btn" onClick={onClose}>
            Close
          </button>
        </div>
      )}
    </Modal>
  );
};

export default BillModal;