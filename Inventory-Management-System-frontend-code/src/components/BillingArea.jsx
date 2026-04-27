import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BillingArea.css'; // Create this CSS file for styling
import Modal from './Modal';
import BillModal from './BillModal';
import Navbar from './Navbar'; // Add this import

const BillingArea = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState('');
  const [discount, setDiscount] = useState(0);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [originalQuantity, setOriginalQuantity] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [showBillModal, setShowBillModal] = useState(false);
  const [billNumber, setBillNumber] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
 useEffect(() => {
  fetchAvailableProducts(searchTerm);
}, [searchTerm]); // Re-fetch when searchTerm changes
  const fetchAvailableProducts = async (query = '') => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      let url = 'http://localhost:8092/api/products';
      if (query) {
        url = `http://localhost:8092/api/products/search?q=${encodeURIComponent(query)}`;
      }
      const response = await axios.get(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      // Filter products with quantity > 0
      const availableProducts = response.data.filter(product => {
        const quantity = Number(product.quantity) || 0;
        return quantity > 0;
      });
      
      setProducts(availableProducts);
    } catch (error) {
      setError('Error fetching products. Please try again later.');
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };
  const updateProductQuantity = async (productId, quantityDelta) => {
    try {
      const productToUpdate = products.find(p => p.pid === productId);
      if (!productToUpdate) return;

      const subCategoryId = productToUpdate.subCategory?.subCatId;
      if (!subCategoryId) {
        console.error('SubCategory ID not found for product:', productToUpdate);
        return;
      }

      const newQuantity = productToUpdate.quantity + quantityDelta;
      const updatedProduct = {
        ...productToUpdate,
        quantity: newQuantity
      };

      const formData = new FormData();
      formData.append('product', new Blob([JSON.stringify(updatedProduct)], { type: 'application/json' }));
      formData.append('subCategoryId', subCategoryId.toString());

      const token = localStorage.getItem('token'); // Get the token from local storage
      await axios.put(`http://localhost:8092/api/updateproduct/${productId}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}` // Include the token in the header
        }
      });

      fetchAvailableProducts();
    } catch (error) {
      console.error('Error updating product quantity:', error);
      throw error;
    }
  };

  const generateBillNumber = () => {
    const timestamp = Date.now();
    const randomNum = Math.floor(Math.random() * 10000); // Random number between 0 and 9999
    return `BILL-${timestamp}-${randomNum}`;
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setDiscount(product.discount || 0);
    setQuantity('');
    setShowBillingModal(true);
  };

  const handleProductDoubleClick = (product) => {
    setSelectedProductDetails(product);
    setShowDetailsModal(true);
  };

  const handleQuantityChange = (e) => {
    const value = e.target.value;
    // Allow empty input or numbers only
    if (value === '' || /^[0-9\b]+$/.test(value)) {
      setQuantity(value);
    }
  };

  const handleCancel = () => {
    setSelectedProduct(null);
    setQuantity('');
    setDiscount(0);
    setEditingItem(null);
    setOriginalQuantity(0);
    setShowBillingModal(false);
  };

  const handleAddToCart = async () => {
    if (!selectedProduct) return;

    try {
      // Convert to number and validate
      const numericQuantity = parseInt(quantity, 10);
      
      if (isNaN(numericQuantity) || numericQuantity < 1) {
        alert('Please enter a valid quantity (minimum 1)');
        return;
      }

      // Get current product stock from fresh data
      const currentProduct = products.find(p => p.pid === selectedProduct.pid);
      if (!currentProduct) return;

      const maxAvailable = currentProduct.quantity + (editingItem ? originalQuantity : 0);
      if (numericQuantity > maxAvailable) {
        alert(`Only ${maxAvailable} items available`);
        return;
      }

      let updatedCart;
      let quantityDelta;

      if (editingItem) {
        // Calculate difference from original cart quantity
        quantityDelta = originalQuantity - numericQuantity;
        updatedCart = cartItems.map(item =>
          item.pid === editingItem.pid
            ? {
                ...item,
                quantity: numericQuantity,
                discount: discount,
                total: numericQuantity * (currentProduct.pprice - (currentProduct.pprice * discount / 100))
              }
            : item
        );
      } else {
        // Add new item logic
        quantityDelta = -numericQuantity;
        const existingItem = cartItems.find(item => item.pid === selectedProduct.pid);
        
        if (existingItem) {
          updatedCart = cartItems.map(item =>
            item.pid === selectedProduct.pid
              ? { 
                  ...item, 
                  quantity: item.quantity + numericQuantity,
                  total: (item.quantity + numericQuantity) * (item.pprice - (item.pprice * item.discount / 100))
                }
              : item
          );
        } else {
          const newItem = {
            ...currentProduct,
            quantity: numericQuantity,
            discount: discount,
            total: numericQuantity * (currentProduct.pprice - (currentProduct.pprice * discount / 100))
          };
          updatedCart = [...cartItems, newItem];
        }
      }

      // Update backend with quantity change
      await updateProductQuantity(selectedProduct.pid, quantityDelta);
      
      // Update local state
      setCartItems(updatedCart);
      handleCancel();
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const handleRemoveFromCart = async (pid) => {
    try {
      const itemToRemove = cartItems.find(item => item.pid === pid);
      if (!itemToRemove) return;

      // Restore stock quantity
      await updateProductQuantity(pid, itemToRemove.quantity);
      
      // Update local state
      setCartItems(cartItems.filter(item => item.pid !== pid));
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleUpdateItem = (item) => {
    const currentProduct = products.find(p => p.pid === item.pid);
    if (!currentProduct) return;

    setSelectedProduct(currentProduct);
    setQuantity(item.quantity.toString());
    setOriginalQuantity(item.quantity);
    setDiscount(item.discount);
    setEditingItem(item);
    setShowBillingModal(true);
  };

  const grandTotal = cartItems.reduce(( sum, item) => sum + item.total, 0);

  const handleGenerateBill = async () => {
    if (!customerName || !customerPhone) {
        alert('Please enter customer name and phone number');
        return;
    }

    if (cartItems.length === 0) {
        alert('Please add items to the cart before generating bill');
        return;
    }

    const billNumber = generateBillNumber(); // Generate unique bill number
    setBillNumber(billNumber); 
    setShowBillModal(true); // Show the bill modal

    // Prepare the bill data
    const billData = {
        billNumber: billNumber,
        customerName: customerName,
        customerPhone: customerPhone,
        customerAddress: customerAddress,
        total: grandTotal,
        items: cartItems.map(item => ({
            pname: item.pname,
            quantity: item.quantity,
            pprice: item.pprice,
            total: item.total
        }))
    };

    
  };

  const handlePrint = () => {
    window.print();
  };
  const resetCartAndCustomer = () => {
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCartItems([]);
  };

  const handleCancelOrder = async () => {
    // Restore all product quantities
    for (const item of cartItems) {
      try {
        await updateProductQuantity(item.pid, item.quantity);
      } catch (error) {
        console.error(`Error restoring quantity for product ${item.pid}:`, error);
      }
    }

    // Reset all states
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setCartItems([]);
  };

  return (
    <div className="billing-area">
      <Navbar />
      
      {loading && <p>Loading products...</p>}
      {error && <p className="error-message">{error}</p>}

      <div className="sections-container">
        {/* Section 1: Available Products */}
        <div className="section products-section">
          <h3>Available Products</h3>
          <div className="search-bar">
    <input
      type="text"
      placeholder="Search by name, company, etc..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
          <div className="product-grid">
            {products.map(product => (
              <div 
                key={product.pid} 
                className="product-card"
                onClick={() => handleProductSelect(product)}
                onDoubleClick={() => handleProductDoubleClick(product)}
              >
                <img
                  src={product.imageDataBase64 || '/assets/placeholder.jpeg'}
                  alt={product.pname}
                  className="product-image"
                />
                <div className="product-info">
                  <h4>{product.pname}</h4>
                  <p>${product.pprice?.toFixed(2)}</p>
                  <p>Stock: {product.quantity}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Cart Table */}
        <div className="section billing-info-section">
          <div className="customer-details">
            <h3>Customer Information</h3>
            <div className="customer-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className='address'>Address</label>
                <textarea className='address1'
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  rows="3"
                />
              </div>
            </div>
          </div>

          <div className="bill-controls">
            <div className="bill-actions">
              
              <button 
                className="btn cancel-order-btn"
                onClick={handleCancelOrder}
              >
                Cancel Order
              </button>
              <button 
                className="btn generate-btn"
                onClick={handleGenerateBill}
              >
                Generate Bill </button>
            </div>
          </div>

          <div className="cart-table-container">
            <h3>Cart Items ({cartItems.length})</h3>
            <div className="table-scroll">
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Product</th>
                    <th>Company</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Disc.</th>
                    <th>Total</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item, index) => (
                    <tr key={item.pid}>
                      <td>{index + 1}</td>
                      <td>{item.pname}</td>
                      <td>{item.companyname}</td>
                      <td>{item.quantity}</td>
                      <td>₹{item.pprice?.toFixed(2)}</td>
                      <td>{item.discount}%</td>
                      <td>₹{item.total?.toFixed(2)}</td>
                      <td className="actions-cell">
                        <button 
                          className="icon-btn edit-btn"
                          onClick={() => handleUpdateItem(item)}
                          aria-label="Edit item"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168l10-10zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207 11.207 2.5zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293l6.5-6.5zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325z"/>
                          </svg>
                        </button>
                        <button 
                          className="icon-btn remove-btn"
                          onClick={() => handleRemoveFromCart(item.pid)}
                          aria-label="Remove item"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4.5 4.5H11V4H4.118ZM2.5 3h11V2h-11v1Z"/>
</svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {cartItems.length === 0 && (
                    <tr>
                      <td colSpan="8" className="empty-cart">
                        No items in cart
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            
            {cartItems.length > 0 && (
              <div className="bill-controls">
                <div className="grand-total">
                  <span>Grand Total:</span>
                  <span>${grandTotal.toFixed(2)}</span>
                </div>
                <div className="bill-actions">
                  <button 
                    className="btn generate-btn"
                    onClick={handleGenerateBill}
                  >
                    Generate Bill
                  </button>
                  <button 
                    className="btn cancel-order-btn"
                    onClick={handleCancelOrder}
                  >
                    Cancel Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Billing Form Modal */}
      <Modal isOpen={showBillingModal} onClose={handleCancel}>
        {selectedProduct && (
          <div className="billing-modal">
            <h3>{editingItem ? 'Edit Item' : 'Add to Cart'}</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Product Name</label>
                <input type="text" value={selectedProduct.pname} readOnly />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input type="text" value={selectedProduct.companyname} readOnly />
              </div>
              <div className="form-group">
                <label>Unit Price</label>
                <input
                  type="text"
                  value={`$${selectedProduct.pprice?.toFixed(2)}`}
                  readOnly
                />
              </div>
              <div className="form-group">
                <label>Available Stock</label>
                <input
                  type="text"
                  value={selectedProduct.quantity}
                  readOnly
                />
              </div>
              <div className="form-group">
                <label>Discount (%)</label>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(Math.min(100, Math.max(0, e.target.value)))}
                  min="0"
                  max="100"
                />
              </div>
              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  value={quantity}
                  onChange={handleQuantityChange}
                  min="1"
                  max={products.find(p => p.pid === selectedProduct?.pid)?.quantity + (editingItem ? originalQuantity : 0) || 0}
                  placeholder="Enter quantity"
                />
              </div>
            </div>
            <div className="modal-actions">
              <button 
                className="btn confirm-btn"
                onClick={handleAddToCart}
              >
                {editingItem ? 'Update Item' : 'Add to Cart'} (${(quantity * (selectedProduct.pprice - (selectedProduct.pprice * discount / 100))).toFixed(2)})
              </button>
              <button 
                className="btn cancel-btn"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Product Details Modal */}
      <Modal isOpen={showDetailsModal} onClose={() => setShowDetailsModal(false)}>
        {selectedProductDetails && (
          <div className="product-details-modal">
            <h2>{selectedProductDetails.pname}</h2>
            <div className="image-container">
              <img
                src={selectedProductDetails.imageDataBase64 || '/assets/placeholder.jpeg'}
                alt={selectedProductDetails.pname}
                className="product-image"
              />
            </div>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Company:</span>
                <span className="detail-value">{selectedProductDetails.companyname}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Price:</span>
                <span className="detail-value">${selectedProductDetails.pprice?.toFixed(2)}</span>
              </div>
              < div className="detail-item">
                <span className="detail-label">Stock:</span>
                <span className="detail-value">{selectedProductDetails.quantity}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Discount:</span>
                <span className="detail-value">{selectedProductDetails.discount}%</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Supplier:</span>
                <span className="detail-value">{selectedProductDetails.supplier}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Expiry Date:</span>
                <span className="detail-value">
                  {selectedProductDetails.expDate || 'N/A'}
                </span>
              </div>
            </div>
            <button 
              className="btn close-btn"
              onClick={() => setShowDetailsModal(false)}
            >
              Close
            </button>
          </div>
        )}
      </Modal>

      {/* Bill Modal */}
      <BillModal
        isOpen={showBillModal}
        onClose={() => setShowBillModal(false)}
        customer={{
          name: customerName,
          phone: customerPhone,
          address: customerAddress
        }}
        items={cartItems}
        total={grandTotal}
        billNumber={billNumber} // Pass the bill number here
        onPrint={handlePrint}
        onSuccess={resetCartAndCustomer}
      />
    </div>
  );
};

export default BillingArea;