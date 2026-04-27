import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './ProductDetails.css';
import ImageModal from './ImageModal';

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [imageUrl, setImageUrl] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

    const user = JSON.parse(localStorage.getItem('user'));
    const isAdmin = location.pathname.includes('admin-dashboard');
    const isProductSpecialist = user?.roles?.includes('ROLE_PRODUCT_SPECIALIST');
    const basePath = isAdmin ? '/admin-dashboard/products' : '/product-specialist-dashboard/products';

    useEffect(() => {
      const fetchData = async () => {
          try {
              setLoading(true);
              const token = localStorage.getItem('token');
              if (!token) {
                  navigate('/login');
                  return;
              }
  
              const [productRes, imageRes] = await Promise.all([
                  axios.get(`http://localhost:8092/api/products/${id}`, {
                      headers: { 'Authorization': `Bearer ${token}` }
                  }),
                  axios.get(`http://localhost:8092/api/product/${id}/image`, {
                      headers: { 'Authorization': `Bearer ${token}` },
                      responseType: "blob"
                  }).catch(error => {
                      // Handle 403 or other errors
                      if (error.response?.status === 403) {
                          console.error('Image access forbidden');
                      } else {
                          console.error('Image request failed:', error);
                      }
                      return { data: null };
                  })
              ]);
  
              setProduct(productRes.data);
  
              if (imageRes?.data instanceof Blob) {
                  setImageUrl(URL.createObjectURL(imageRes.data));
              } else {
                  setImageUrl(null);
              }
          } catch (error) {
              console.error('Error fetching data:', error);
              setError(error.response?.data?.message || 'Failed to fetch product details');
              // Handle specific error codes
              if (error.response?.status === 403 || error.response?.status === 401) {
                  navigate('/unauthorized');
              }
          } finally {
              setLoading(false); // Ensure loading is false even on error
          }
      };
  
      if (id && !isNaN(id)) {
          fetchData();
      }
  }, [id, navigate]);
    const handleDelete = async () => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:8092/api/deleteproduct/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            navigate(basePath);
        } catch (error) {
            console.error('Error deleting product:', error);
            alert('Failed to delete product. Please try again.');
        }
    };

    const handleEdit = () => {
        navigate(`${basePath}/edit/${id}`);
    };

    const handleClose = () => {
        navigate(basePath);
    };

    const handleImageClick = () => setIsModalOpen(true);
    const handleModalClose = () => setIsModalOpen(false);

    if (loading) {
        return <div className="loading-container">Loading product details...</div>;
    }

    if (error) {
        return (
            <div className="error-container">
                <h2>Error Loading Product</h2>
                <p>{error}</p>
                <button onClick={() => navigate(basePath)}>Back to Products</button>
            </div>
        );
    }

    const isOutOfStock = product.quantity === 0 || product.status === 'Not Available';

    return (
        <div className={`product-details ${isOutOfStock ? 'out-of-stock' : ''}`}>
            <div className="close-icon" onClick={handleClose} title="Close">
                &times;
            </div>
            <h2>Product Details</h2>
            <div className="details-container">
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={product.pname}
                        className="details-image"
                        onClick={handleImageClick}
                    />
                ) : (
                    <div className="image-placeholder">
                        <p>Image Not Available</p>
                    </div>
                )}
                
                <div className="details-info">
                    <p><strong>Product ID:</strong> {product.pid}</p>
                    <p><strong>Product PIN:</strong> {product.productPin}</p>
                    <p><strong>Name:</strong> {product.pname}</p>
                    <p><strong>Subcategory:</strong> {product.subCategory?.subCatName || 'N/A'}</p>
                    <p><strong>Supplier:</strong> {product.supplier}</p>
                    <p><strong>Company:</strong> {product.companyname}</p>
                    <p><strong>Price:</strong> ${product.pprice?.toFixed(2)}</p>
                    <p><strong>Purchase Price:</strong> ${product.purprice?.toFixed(2)}</p>
                    <p><strong>Discount:</strong> {product.discount}%</p>
                    <p><strong>Quantity:</strong> {product.quantity}</p>
                    <p><strong>Status:</strong> {product.status}</p>
                    <p><strong>Expiry Date:</strong>
                        {product.expDate ? new Date(product.expDate).toLocaleDateString() : 'N/A'}
                    </p>
                    <p><strong>Barcode:</strong> {product.barcode}</p>
                    <p><strong>Created Date:</strong>
                        {product.createdDate ? new Date(product.createdDate).toLocaleString() : 'N/A'}
                    </p>
                </div>
            </div>
            
            <div className="button-group">
                <button className="edit-button" onClick={handleEdit}>Edit</button>
                {(isAdmin || isProductSpecialist) && (
                    <button className="delete-button" onClick={handleDelete}>Delete</button>
                )}
            </div>

            {isModalOpen && (
                <ImageModal 
                    imageUrl={imageUrl} 
                    onClose={handleModalClose} 
                    productName={product.pname}
                />
            )}
        </div>
    );
}

export default ProductDetails;