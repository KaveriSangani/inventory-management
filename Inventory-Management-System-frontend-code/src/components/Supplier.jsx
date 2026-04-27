import React, { useEffect, useState } from 'react';
import axios from 'axios'; // Ensure axios is set up to include base URL
import './Supplier.css';
import { FiEdit, FiTrash2, FiPlus, FiSearch, FiMail } from 'react-icons/fi';
const Supplier = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [supplier, setSupplier] = useState({ 
    inVoiceNo: '', 
    supplierName: '', 
    supplierContact: '', 
    email: '',
    description: '' 
  });
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:8092/api/suppliers', {
        headers: { Authorization: `Bearer ${token}` } // Corrected line
      });
      setSuppliers(response.data);
    } catch (error) {
      setError('Failed to fetch suppliers');
      console.error('Error fetching suppliers:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSupplier(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const token = localStorage.getItem('token');
        const config = { headers: { Authorization: `Bearer ${token}` } };
        
        if (isEditing) {
            // Convert inVoiceNo to number explicitly
            await axios.put(
                `http://localhost:8092/api/suppliers/${Number(supplier.inVoiceNo)}`,
                supplier,
                config
            );
        } else {
            await axios.post('http://localhost:8092/api/suppliers', supplier, config);
        }
        await fetchSuppliers();
        closeForm();
    } catch (error) {
        setError('Operation failed. Please try again.');
        console.error('Error saving supplier:', error);
    }
};

  const handleEdit = (supplier) => {
    setSupplier({
      inVoiceNo: supplier.inVoiceNo?.toString() || '', // Convert to string and handle null
      supplierName: supplier.supplierName || '',
      supplierContact: supplier.supplierContact || '',
      email: supplier.email || '',
      description: supplier.description || ''
    });
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this supplier?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`http://localhost:8092/api/suppliers/${id}`, {
          headers: { Authorization: `Bearer ${token}` } // Corrected line
        });
        await fetchSuppliers();
      } catch (error) {
        setError('Failed to delete supplier');
        console.error('Error deleting supplier:', error);
      }
    }
  };

  const openForm = () => {
    setShowForm(true);
    resetForm();
  };

  const closeForm = () => {
    setShowForm(false);
    resetForm();
  };

  const resetForm = () => {
    setSupplier({ 
      inVoiceNo: '', 
      supplierName: '', 
      supplierContact: '', 
      email: '',
      description: '' 
    });
    setIsEditing(false);
    setError('');
  };

  return (
    <div className="supplier-management">
      {/* Header Section */}
      {/* Updated Header Section */}
<div className="supplier-header">
  <div className="header-content">
    <div className="header-actions">
      <div className="search-container">
        
        <input
          type="text"
          placeholder="Search suppliers..."
          className="search-input"
          // Add search functionality if needed
        />
      </div>
      <button className="add-supplier-btn" onClick={openForm}>
        <FiPlus className="btn-icon" />
        <span>Add Supplier</span>
      </button>
    </div>
  </div>
</div>

      {/* Error Message */}
      {error && (
        <div className="error-alert">
          <span className="alert-text">{error}</span>
          <button className="alert-close" onClick={() => setError('')}>&times;</button>
        </div>
      )}

      {/* Form Overlay */}
      {showForm && (
        <div className="form-overlay" onClick={closeForm}>
          <form className="supplier-form" onSubmit={handleSubmit} onClick={(e) => e.stopPropagation()}>
            <div className="form-header">
              <h2>{isEditing ? 'Edit Supplier' : 'New Supplier'}</h2>
              <button type="button" className="close-btn" onClick={closeForm}>
                &times;
              </button>
            </div>

            <div className="form-grid">
             {/* Updated Form Grid in the JSX */}
<div className="form-grid">
  <div className="form-group">
    <label>Invoice Number</label>
    <input
      type="number"
      name="inVoiceNo"
      value={supplier.inVoiceNo}
      onChange={handleChange}
      required
    />
  </div>
  
  <div className="form-group">
    <label>Supplier Name</label>
    <input
      type="text"
      name="supplierName"
      value={supplier.supplierName}
      onChange={handleChange}
      required
    />
  </div>

  <div className="form-group contact-group">
    <label>Contact Number</label>
    <input
      type="tel"
      name="supplierContact"
      value={supplier.supplierContact}
      onChange={handleChange}
      required
    />
  </div>

  {/* Updated Email Input Section */}
<div className="form-group email-group">
  <label>Email Address</label>
  <div className="email-input-wrapper">
    <input
      type="email"
      name="email"
      value={supplier.email}
      onChange={handleChange}
      required
    />
    <FiMail className="email-icon" />
  </div>
</div>
</div>
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                name="description"
                value={supplier.description}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn primary">
                {isEditing ? 'Update Supplier' : 'Create Supplier'}
              </button>
              <button type="button" className="btn secondary" onClick={closeForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Suppliers List */}
      <div className="suppliers-container">
        {suppliers.length === 0 ? (
          <div className="empty-state">
            <img src="/assets/empty-suppliers.svg" alt="No suppliers" />
            <p>No suppliers found</p>
          </div>
        ) : (
          <div className="responsive-table">
            <table className="suppliers-table">
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Supplier Name</th>
                  <th>Contact</th>
                  <th>Email</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {suppliers.map((sup) => (
                  <tr key={sup.inVoiceNo}>
                    <td data-label="Invoice #">{sup.inVoiceNo}</td>
                    <td data-label="Supplier Name">{sup.supplierName}</td>
                    <td data-label="Contact">{sup.supplierContact}</td>
                    <td data-label="Email">
                      <a href={`mailto:${sup.email}`} className="email-link">
                        <FiMail /> {sup.email}
                      </a>
                    </td>
                    <td data-label="Description" className="description-cell">
                      {sup.description}
                    </td>
                    <td data-label="Actions" className="actions-cell">
                      <button className="icon-btn edit" onClick={() => handleEdit(sup)}>
                        <FiEdit />
                      </button>
                      <button className="icon-btn delete" onClick={() => handleDelete(sup.inVoiceNo)}>
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Supplier;