import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './EditProduct.css';
import dayjs from 'dayjs';
import { DatePicker } from 'antd';

function EditProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState({
    productPin: '',
    pname: '',
    pprice: '',
    purprice: '',
    expDate: '',
    subCategoryId: '',
    supplier: '',
    discount: 0,
    quantity: '',
    image: null,
    companyname: '',
    barcode: '',
    emiEnabled: false,
    emiMonths: 0,
    emiInterestRate: 0,

    
  });

  const [subCategories, setSubCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const isAdmin = location.pathname.includes('admin-dashboard');
  const basePath = isAdmin ? '/admin-dashboard/products' : '/product-specialist-dashboard/products';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const [productRes, subCatRes] = await Promise.all([
          axios.get(`/editproduct/${id}`, {
            headers: { 'Authorization': `Bearer ${token}` }
          }),
          axios.get('/subcategories', {
            headers: { 'Authorization': `Bearer ${token}` }
          })
        ]);

        setProduct({
          // Existing fields
        ...productRes.data,
        // Ensure numeric fields have fallbacks
       
        discount: productRes.data.discount || 0,
        subCategoryId: productRes.data.subCategory?.subCatId || '',
        emiEnabled: productRes.data.emiEnabled || false,
        emiMonths: productRes.data.emiMonths || 0,
        emiInterestRate: productRes.data.emiInterestRate || 0
        });
        setSubCategories(subCatRes.data);
      } catch (error) {
        console.error('Error fetching data:', error.response?.data || error.message);
      }
    };
    fetchData();
  }, [id]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (event) => {
    setProduct(prev => ({ ...prev, image: event.target.files[0] }));
  };

  const handleUpdateProduct = async (event) => {
    event.preventDefault();
     // Validate seasonal discount fields
 
    const formData = new FormData();
    const productToSend = {
      ...product,

      pprice: parseFloat(product.pprice),
      purprice: parseFloat(product.purprice),
      discount: parseInt(product.discount),
      quantity: parseInt(product.quantity),
      productPin: parseInt(product.productPin),
      expDate: product.expDate,
      emiEnabled: product.emiEnabled,
      emiMonths: product.emiEnabled ? parseInt(product.emiMonths) : 0,
      emiInterestRate: product.emiEnabled ? parseFloat(product.emiInterestRate) : 0,

    };

    formData.append('product', new Blob([JSON.stringify(productToSend)], { type: 'application/json' }));
    formData.append('imageFile', product.image);
    formData.append('subCategoryId', product.subCategoryId);

    try {
      const token = localStorage.getItem('token');
      await axios.put(`/updateproduct/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      navigate(`${basePath}/${id}`);
    } catch (error) {
      console.error('Error updating product:', error.response?.data || error.message);
    }
  };
 // Update predefined seasons with discount percentages
 


  // Update handleSeasonalChange function
 // Update the handleSeasonalChange function
 


// Update the productToSend object
const productToSend = {
  ...product,
  
  pprice: parseFloat(product.pprice),
  purprice: parseFloat(product.purprice),
  discount: parseInt(product.discount),
  quantity: parseInt(product.quantity),
  productPin: parseInt(product.productPin),
  emiEnabled: product.emiEnabled,
  emiMonths: product.emiEnabled ? parseInt(product.emiMonths) : 0,
  emiInterestRate: product.emiEnabled ? parseFloat(product.emiInterestRate) : 0
};
  const isOutOfStock = product.quantity === 0 || product.status === 'Not Available';

  return (
    <div className={`edit-product-container ${isOutOfStock ? 'out-of-stock' : ''}`}>
      <div className="close-button" onClick={() => navigate(basePath)}>
        &times;
      </div>
      <h1>Edit Product</h1>
      <form onSubmit={handleUpdateProduct} className="edit-product-form">
        <label>
          Product Name:
          <input type="text" name="pname" value={product.pname} onChange={handleInputChange} required />
        </label>

        <label>
          Product Pin:
          <input type="text" name="productPin" value={product.productPin} onChange={handleInputChange} required />
        </label>

        <label>
          Price:
          <input type="number" name="pprice" value={product.pprice} onChange={handleInputChange} required />
        </label>

        <label>
          Purchase Price:
          <input type="number" name="purprice" value={product.purprice} onChange={handleInputChange} required />
        </label>

        <label>
          Expiry Date:
          <input type="date" name="expDate" value={product.expDate} onChange={handleInputChange} required />
        </label>

        <label>
          SubCategory:
          <select 
            name="subCategoryId" 
            value={product.subCategoryId} 
            onChange={handleInputChange} 
            required
          >
            <option value="">Select SubCategory</option>
            {subCategories.map(subCategory => (
              <option key={subCategory.subCatId} value={subCategory.subCatId}>
                {subCategory.subCatName}
              </option>
            ))}
          </select>
        </label>

        <label>
          Company Name:
          <input 
            type="text" 
            name="companyname" 
            value={product.companyname} 
            onChange={handleInputChange} 
            required 
          />
        </label>

        <label>
          Supplier:
          <input type="text" name="supplier" value={product.supplier} onChange={handleInputChange} required />
        </label>

        <label>
          Discount:
          <input type="number" name="discount" value={product.discount} onChange={handleInputChange} required />
        </label>

        <label>
          Quantity:
          <input type="number" name="quantity" value={product.quantity} onChange={handleInputChange} required />
        </label>

       
        <div className="emi-section">
          <label className="emi-toggle">
            <input
              type="checkbox"
              checked={product.emiEnabled}
              onChange={(e) => setProduct(prev => ({
                ...prev,
                emiEnabled: e.target.checked
              }))}
            />
            Enable EMI
          </label>

          {product.emiEnabled && (
            <div className="emi-fields">
              <label>
                EMI Months:
                <input
                  type="number"
                  name="emiMonths"
                  min="1"
                  value={product.emiMonths}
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
                  value={product.emiInterestRate}
                  onChange={handleInputChange}
                  required
                />
              </label>
            </div>
          )}
        </div>

        <label>
          Barcode:
          <input 
            type="text" 
            value={product.barcode || ''} 
            readOnly 
          />
        </label>

        <label>
          Image:
          <input type="file" onChange={handleImageChange} />
        </label>

        <button type="submit" className="submit-button">
          Update Product
        </button>
      </form>
    </div>
  );
}

export default EditProduct;