import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { useNavigate, useLocation } from 'react-router-dom';
import './AddProduct.css';
import dayjs from 'dayjs';
import { DatePicker } from 'antd';

function AddProduct() {
  const [newProduct, setNewProduct] = useState({
    productPin: '',
    pname: '',
    pprice: '',
    purprice: '',
    expDate: '',
    subCategoryId: '',
    supplier: '',
    discount: '',
    quantity: '',
   
    image: null,
    companyname: '',
    emiEnabled: false,
    emiMonths: 0,
    emiInterestRate: 0,

   
  });

  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = location.pathname.includes('admin-dashboard');

  useEffect(() => {
    const fetchSubCategories = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('/subcategories', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (Array.isArray(response.data)) {
          const subCategoryList = response.data.map(subCategory => ({
            subCatId: subCategory.subCatId,
            subCatName: subCategory.subCatName,
          }));
          setSubCategories(subCategoryList);
        }
      } catch (error) {
        setError('Failed to fetch subcategories. Please try again.');
      }
    };

    fetchSubCategories();
  }, []);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setNewProduct({ ...newProduct, [name]: value });
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file?.size > 10 * 1024 * 1024) {
      alert('File size exceeds 10MB');
      return;
    }
    setNewProduct({ ...newProduct, image: file });
  };


  

  const handleAddProduct = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
  
    const formData = new FormData();
    const { subCategoryId, image, ...productData } = newProduct;
  
    // Include ALL required fields and handle EMI properly
    const productToSend = {
      ...productData, // Spread remaining fields from productData
      pprice: parseFloat(newProduct.pprice) || 0,
      purprice: parseFloat(newProduct.purprice) || 0,
      productPin: newProduct.productPin, // Added missing field
      status: "In Stock", // Default status to avoid null
      emiEnabled: newProduct.emiEnabled,
      emiMonths: newProduct.emiEnabled ? parseInt(newProduct.emiMonths) || 0 : null, // Set to null when disabled
      emiInterestRate: newProduct.emiEnabled ? parseFloat(newProduct.emiInterestRate) || 0 : null,
    };
  
    formData.append('product', new Blob([JSON.stringify(productToSend)], { 
      type: 'application/json' 
    }));
    
    if (image) formData.append('imageFile', image);
    formData.append('subCategoryId', subCategoryId);
  
    try {
      const token = localStorage.getItem('token');
      await axios.post('/saveProduct', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        },
      });
  
      navigate(isAdmin ? '/admin-dashboard/products' : '/product-specialist-dashboard/products');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to add product');
    } finally {
      setLoading(false);
    }
  };
  
 
  const basePath = isAdmin ? '/admin-dashboard/products' : '/product-specialist-dashboard/products';

  return (
    <div className="add-product-container">
      <div className="close-button" onClick={() => navigate(basePath)}>
        &times;
      </div>
      <h1>Add New Product</h1>
      {error && <p className="error-message">{error}</p>}
      <form onSubmit={handleAddProduct} className="add-product-form">
        {/* Existing form fields */}
        <label>
          Product Name:
          <input type="text" name="pname" value={newProduct.pname} onChange={handleInputChange} required />
        </label>

        <label>
          Product Pin:
          <input type="text" name="productPin" value={newProduct.productPin} onChange={handleInputChange} required />
        </label>

        <label>
          Price:
          <input type="number" name="pprice" value={newProduct.pprice} onChange={handleInputChange} required />
        </label>

        <label>
          Purchase Price:
          <input type="number" name="purprice" value={newProduct.purprice} onChange={handleInputChange} required />
        </label>

        <label>
          Expiry Date:
          <input type="date" name="expDate" value={newProduct.expDate} onChange={handleInputChange} required />
        </label>

        <label>
          SubCategory:
          <select name="subCategoryId" value={newProduct.subCategoryId} onChange={handleInputChange} required>
            <option value="">Select SubCategory</option>
            {subCategories.map(subCategory => (
              <option key={subCategory.subCatId} value={subCategory.subCatId}>
                {subCategory.subCatName}
              </option>
            ))}
          </select>
        </label>

        <label>
          Supplier:
          <input type="text" name="supplier" value={newProduct.supplier} onChange={handleInputChange} required />
        </label>

        <label>
          Company Name:
          <input type="text" name="companyname" value={newProduct.companyname} onChange={handleInputChange} required />
        </label>

        <label>
          Discount:
          <input type="number" name="discount" value={newProduct.discount} onChange={handleInputChange} required />
        </label>

        <label>
          Quantity:
          <input type="number" name="quantity" value={newProduct.quantity} onChange={handleInputChange} required />
        </label>

       
        {/* EMI Settings Section */}
        <div className="emi-section">
          <label className="emi-toggle">
            <input
              type="checkbox"
              checked={newProduct.emiEnabled}
              onChange={(e) => setNewProduct({...newProduct, emiEnabled: e.target.checked})}
            />
            Enable EMI
          </label>

          {newProduct.emiEnabled && (
            <div className="emi-fields">
              <label>
                EMI Months:
                <input
                  type="number"
                  name="emiMonths"
                  min="1"
                  value={newProduct.emiMonths}
                  onChange={handleInputChange}
                  required
                />
              </label>

              <label>
                Interest Rate (%):
                <input
                  type="number"
                  step="0.1"
                  name="emiInterestRate"
                  min="0"
                  value={newProduct.emiInterestRate}
                  onChange={handleInputChange}
                  required
                />
              </label>
            </div>
          )}
        </div>

        <label>
          Product Image:
          <input type="file" onChange={handleImageChange} required />
        </label>

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  );
}

export default AddProduct;