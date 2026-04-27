import React, { useState, useEffect } from 'react';
import { Form, Button, Table, Alert, Spinner } from 'react-bootstrap';
import axios from 'axios';

const SeasonalDiscounts = () => {
  const [discounts, setDiscounts] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    discountType: 'FLAT',
    discountValue: 10,
    productIds: []
  });

  const api = axios.create({
    baseURL: 'http://localhost:8092/api',
    headers: {
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    }
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [discountsRes, productsRes] = await Promise.all([
        api.get('/seasonal-discounts/active'),
        api.get('/products')
      ]);
      
      setDiscounts(discountsRes.data);
      setProducts(productsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const payload = {
        ...formData,
        products: formData.discountType === 'PRODUCT_WISE' 
          ? products.filter(p => formData.productIds.includes(p.pid))
          : []
      };
      
      await api.post('/seasonal-discounts', payload);
      await fetchData();
      setFormData({
        name: '',
        startDate: '',
        endDate: '',
        discountType: 'FLAT',
        discountValue: 10,
        productIds: []
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyDiscount = async (discountId) => {
    try {
      setLoading(true);
      await api.post(`/seasonal-discounts/${discountId}/apply`);
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteDiscount = async (discountId) => {
    try {
      setLoading(true);
      await api.delete(`/seasonal-discounts/${discountId}`);
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleProductSelection = (productId) => {
    setFormData(prev => ({
      ...prev,
      productIds: prev.productIds.includes(productId)
        ? prev.productIds.filter(id => id !== productId)
        : [...prev.productIds, productId]
    }));
  };

  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div className="container mt-4">
      
      
      <Form onSubmit={handleSubmit} className="mb-4 p-3 border rounded">
        <Form.Group className="mb-3">
          <Form.Label>Discount Name</Form.Label>
          <Form.Control 
            type="text"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Discount Type</Form.Label>
          <Form.Select
            value={formData.discountType}
            onChange={e => setFormData({...formData, discountType: e.target.value})}
          >
            <option value="FLAT">Flat Discount (All Products)</option>
            <option value="PRODUCT_WISE">Product-wise Discount</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Discount Percentage</Form.Label>
          <Form.Control
            type="number"
            min="1"
            max="100"
            value={formData.discountValue}
            onChange={e => setFormData({...formData, discountValue: e.target.value})}
            required
          />
        </Form.Group>

        <div className="row mb-3">
          <Form.Group className="col-md-6">
            <Form.Label>Start Date</Form.Label>
            <Form.Control
              type="date"
              value={formData.startDate}
              onChange={e => setFormData({...formData, startDate: e.target.value})}
              required
            />
          </Form.Group>
          
          <Form.Group className="col-md-6">
            <Form.Label>End Date</Form.Label>
            <Form.Control
              type="date"
              value={formData.endDate}
              onChange={e => setFormData({...formData, endDate: e.target.value})}
              required
            />
          </Form.Group>
        </div>

        {formData.discountType === 'PRODUCT_WISE' && (
          <Form.Group className="mb-3">
            <Form.Label>Select Products</Form.Label>
            <div className="product-grid">
              {products.map(product => (
                <div 
                  key={product.pid}
                  className={`product-card ${formData.productIds.includes(product.pid) ? 'selected' : ''}`}
                  onClick={() => toggleProductSelection(product.pid)}
                >
                  <img 
                    src={product.imageDataBase64 || '/placeholder-product.jpg'} 
                    alt={product.pname}
                    className="product-image"
                  />
                  <div className="product-info">
                    <div className="product-name">{product.pname}</div>
                    <div className="product-price">
                      ${product.pprice} (Current Discount: {product.discount || 0}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Form.Group>
        )}

        <Button variant="primary" type="submit" className="w-100">
          Create Seasonal Discount
        </Button>
      </Form>

      <h3>Active Discount Campaigns</h3>
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>Campaign Name</th>
            <th>Type</th>
            <th>Discount</th>
            <th>Duration</th>
            <th>Affected Products</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {discounts.map(discount => (
            <tr key={discount.id}>
              <td>{discount.name}</td>
              <td>{discount.discountType}</td>
              <td>{discount.discountValue}%</td>
              <td>
                {new Date(discount.startDate).toLocaleDateString()} - 
                {new Date(discount.endDate).toLocaleDateString()}
              </td>
              <td>
                {discount.discountType === 'FLAT' 
                  ? 'All Products'
                  : discount.products?.map(p => p.pname).join(', ')}
              </td>
              <td>
                <Button 
                  variant="success"
                  size="sm"
                  onClick={() => handleApplyDiscount(discount.id)}
                  className="me-2"
                >
                  Apply Now
                </Button>
                <Button 
                  variant="danger"
                  size="sm"
                  onClick={() => handleDeleteDiscount(discount.id)}
                >
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default SeasonalDiscounts;