import React, { useEffect, useState } from 'react';
import Modal from '../Modal';
import axios from '../../axios';
import './CategoryManagement.css';

const SubCategoryDetailsModal = ({ subCategory, onClose }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`/products/bySubCategory?subCatId=${subCategory.subCatId}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setProducts(response.data);
      } catch (err) {
        setError('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    if (subCategory) {
      fetchProducts();
    }
  }, [subCategory]);

  return (
    <Modal isOpen={true} onClose={onClose}>
      <h2>{subCategory.subCatName} Products</h2>
      <div className="details-grid">
        <div className="detail-item">
          <label>Subcategory ID:</label>
          <span>{subCategory.subCatId}</span>
        </div>
        <div className="detail-item">
          <label>Parent Category:</label>
          <span>{subCategory.category?.catName}</span>
        </div>
      </div>

      <div className="products-section">
        <h3>Products ({products.length})</h3>
        {loading ? (
          <div className="loading-spinner"></div>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <div className="products-grid">
          {products.map(product => (
            <div key={product.pid} className="product-card">
              <div className="image-container">
                {product.imageDataBase64 ? (
                  <img 
                    src={product.imageDataBase64}
                    alt={product.pname}
                    className="product-image"
                    onError={(e) => {
                      e.target.src = '/placeholder-product.png';
                      e.target.className = 'image-fallback';
                    }}
                  />
                ) : (
                  <div className="image-placeholder">
                    <span>No Image</span>
                  </div>
                )}
              </div>
              <div className="product-info">
                <h4>{product.pname}</h4>
                <p>Price: ${product.pprice?.toFixed(2)}</p>
                <p>Barcode: {product.barcode}</p>
                <p>Stock: {product.quantity}</p>
              </div>
            </div>
          ))}
        </div>
        )}
      </div>

      <div className="modal-actions">
        <button onClick={onClose}>Close</button>
      </div>
    </Modal>
  );
};

export default SubCategoryDetailsModal;