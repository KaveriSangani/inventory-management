// components/ExpiredProductsModal.jsx
import React, { useEffect, useState } from 'react';
import Modal from './Modal'; // Ensure you have a Modal component
import axios from '../axios'; // Ensure axios is set up to include base URL

const ExpiredProductsModal = ({ isOpen, onClose }) => {
  const [expiredProducts, setExpiredProducts] = useState([]);

  // Fetch expired products
  const fetchExpiredProducts = async () => {
    try {
      const token = localStorage.getItem('token'); // Get the token from local storage
      const response = await axios.get('http://localhost:8092/api/products/expired', {
        headers: {
          'Authorization': `Bearer ${token}` // Include the token in the header
        }
      });
      setExpiredProducts(response.data);
    } catch (error) {
      console.error('Error fetching expired products:', error);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchExpiredProducts();
    }
  }, [isOpen]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>Expired Products</h2>
      {expiredProducts.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Product ID</th>
              <th>Product Image</th>
              <th>Product Name</th>
              <th>Discount</th>
              <th>Quantity</th>
              <th>Purchase Price</th>
              <th>Price</th>
              <th>Created Date</th>
              <th>Expiry Date</th>
            </tr>
          </thead>
          <tbody>
            {expiredProducts.map(product => (
              <tr key={product.pid}>
                <td>{product.pid}</td>
                <td>
                  <img
                    src={product.imageDataBase64 || '/assets/placeholder.jpeg'}
                    alt={product.pname}
                    style={{ width: '50px', height: '50px' }}
                    onError={(e) => {
                      e.target.src = '/assets/placeholder.jpeg'; // Fallback on error
                    }}
                  />
                </td>
                <td>{product.pname}</td>
                <td>{product.discount}</td>
                <td>{product.quantity}</td>
                <td>${product.purprice?.toFixed(2)}</td>
                <td>${product.pprice?.toFixed(2)}</td>
                <td>{new Date(product.createdDate).toLocaleDateString()}</td>
                <td>{new Date(product.expDate).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No expired products found.</p>
      )}
      <button onClick={onClose}>Close</button>
    </Modal>
  );
};

export default ExpiredProductsModal;