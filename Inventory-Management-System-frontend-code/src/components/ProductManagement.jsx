// components/ProductManagement.jsx
import React, { useState, useEffect } from 'react';
import axios from '../axios'; // Ensure axios is set up to include base URL
import { useNavigate, useLocation } from 'react-router-dom';
import './ProductManagement.css';

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6); // Set the number of items per page
  const navigate = useNavigate();
  const location = useLocation(); // Get location object
  
  // Determine dashboard context
  const isAdmin = location.pathname.includes('admin-dashboard');

  // Fetch Products
  // Update the fetchProducts function
  const fetchProducts = async () => {
    try {
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:8092/api/products', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        const updatedProducts = response.data.map(product => ({
            ...product,
            status: product.quantity > 0 ? 'Available' : 'Not Available'
        }));

        setProducts(updatedProducts);
        setFilteredProducts(updatedProducts);
    } catch (error) {
        //console.error('Error fetching products:', error.response ? error.response.data : error.message);
    }
};
  useEffect(() => {
    fetchProducts(); // Fetch products on component mount
  }, []);

  // Handle Search Input
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  // Filter Products on Search Input Change
 // Replace the existing useEffect for filtering with this
useEffect(() => {
  const filtered = products.filter((product) => {
    const searchText = searchTerm.toLowerCase();
    
    // Safely handle null/undefined values
    return (
      (product.pname?.toLowerCase() || '').includes(searchText) ||
      (product.supplier?.name?.toLowerCase() || '').includes(searchText)|| // Access supplier's name
      (product.status?.toLowerCase() || '').includes(searchText) ||
      (product.pprice?.toString() || '').includes(searchText) ||
      (product.quantity?.toString() || '').includes(searchText) ||
      (product.pid?.toString() || '').includes(searchText)
    );
  });
  setFilteredProducts(filtered);
}, [searchTerm, products]);
  // Handle Add Product
  const handleAddProduct = () => {
    const base = isAdmin ? '/admin-dashboard' : '/product-specialist-dashboard';
    navigate(`${base}/products/add-product`);
  };

  // Handle Product Click
  const handleProductClick = (productId) => {
    const basePath = isAdmin
      ? '/admin-dashboard/products'
      : '/product-specialist-dashboard/products';
    navigate(`${basePath}/${productId}`);
  };

  // Handle Delete Product
  const handleDeleteProduct = async (productId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://localhost:8092/api/deleteproduct/${productId}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      fetchProducts(); // Refresh the product list after deletion
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  // Pagination Logic
  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Change Page
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="product-management">

      {/* Search Bar */}
     {/* Header Section */}
<div className="header-row">
  <div className="search-container">
    <div className="search-wrapper">
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={handleSearchChange}
        className="search-input"
      />
    </div>
  </div>

  <div className="button-container">
    <button className="add-product-button" onClick={handleAddProduct}>
      Add New Product
    </button>
  </div>
</div>
      {/* Product Grid */}
     
<div className="product-grid">
  {currentProducts.length > 0 ? (
    currentProducts.map((product) => (
      <div
        key={product.pid}
        className={`product-card ${product.status === 'Not Available' ? 'out-of-stock' : ''}`}
        onClick={() => handleProductClick(product.pid)}
      >
        <div className="image-container">
          <img
            src={product.imageDataBase64 || '/assets/placeholder.jpeg'}
            alt={product.pname}
            className="product-image"
            onError={(e) => {
              e.target.src = '/assets/placeholder.jpeg';
            }}
          />
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.pname}</h3>
          <p className="product-price">${product.pprice?.toFixed(2)}</p>
          <div className={`status-indicator ${product.status === 'Available' ? 'in-stock' : 'out-stock'}`}>
            {product.status}
          </div>
        </div>
      </div>
    ))
  ) : (
    <p className="no-products">No products found...</p>
  )}
</div>

      {/* Pagination Controls */}
    
      <div className="pagination">
  <button 
    className="page-button" 
    onClick={() => handlePageChange(currentPage - 1)}
    disabled={currentPage === 1}
  >
    &laquo; Previous
  </button>

  {Array.from({ length: totalPages }, (_, index) => {
    const pageNumber = index + 1;
    // Show first page, last page, and pages around current page
    if (
      pageNumber === 1 ||
      pageNumber === totalPages ||
      (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
    ) {
      return (
        <button
          key={pageNumber}
          onClick={() => handlePageChange(pageNumber)}
          className={`page-button ${currentPage === pageNumber ? 'active' : ''}`}
        >
          {pageNumber}
        </button>
      );
    }
    // Show ellipsis for hidden pages
    if (pageNumber === currentPage - 2 || pageNumber === currentPage + 2) {
      return <span key={pageNumber} className="ellipsis">...</span>;
    }
    return null;
  })}

  <button 
    className="page-button" 
    onClick={() => handlePageChange(currentPage + 1)}
    disabled={currentPage === totalPages}
  >
    Next &raquo;
  </button>
</div>

    </div>
  );
}

export default ProductManagement;