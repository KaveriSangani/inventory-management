import React, { useEffect, useState } from 'react';
import axios from '../axios';
import Modal from '../Modal';
import CategoryListItem from './CategoryListItem';
import SubCategoryDetailsModal from './SubCategoryDetailsModal';
import './CategoryManagement.css';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ catId: '', catName: '' });
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [error, setError] = useState('');
  const [modalType, setModalType] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/categories', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setCategories(response.data);
      setError('');
    } catch (error) {
      setError(error.response?.data?.message || 'Error fetching categories');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategory.catId || !newCategory.catName) {
      setError('Category ID and Name are required');
      return;
    }
    
    try {
      const response = await axios.post('/saveCategory', newCategory, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
      setCategories([...categories, response.data]);
      setNewCategory({ catId: '', catName: '' });
      setModalType('');
    } catch (error) {
      setError(error.response?.data?.message || 'Error adding category');
    }
  };

  const handleAddSubCategory = async (categoryId, subCategoryData) => {
    if (!subCategoryData.subCatId || !subCategoryData.subCatName) {
      setError('Subcategory ID and Name are required');
      return;
    }
  
    try {
      const response = await axios.post(
        `/categories/${categoryId}/subcategories`,
        subCategoryData, 
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      
      setCategories(categories.map(cat => 
        cat.catId === categoryId ? 
        { ...cat, subCategories: [...(cat.subCategories || []), response.data] } : 
        cat
      ));
    } catch (error) {
      setError(error.response?.data?.message || 'Error adding subcategory');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await axios.delete(`/deleteCategory/${id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setCategories(categories.filter(cat => cat.catId !== id));
      } catch (error) {
        setError(error.response?.data?.message || 'Failed to delete category');
      }
    }
  };

  return (
    <div className="category-management">
      <div className="header">
        <button className="add-button" onClick={() => setModalType('addCategory')}>
          + Add Category
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {loading && <div className="loading-spinner"></div>}

      <div className="category-grid">
        {categories.map(category => (
          <CategoryListItem
            key={category.catId}
            category={category}
            onAddSubCategory={handleAddSubCategory}
            onDeleteCategory={handleDeleteCategory}
            onManageSubCategory={setSelectedSubCategory}
          />
        ))}
      </div>

      <Modal isOpen={modalType === 'addCategory'} onClose={() => setModalType('')}>
        <h2>Add New Category</h2>
        <div className="form-group">
          <label>Category ID:</label>
          <input
            value={newCategory.catId}
            onChange={e => setNewCategory({...newCategory, catId: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Category Name:</label>
          <input
            value={newCategory.catName}
            onChange={e => setNewCategory({...newCategory, catName: e.target.value})}
            required
          />
        </div>
        <div className="modal-actions">
          <button onClick={handleAddCategory} disabled={!newCategory.catId || !newCategory.catName}>
            Save
          </button>
          <button className="secondary" onClick={() => setModalType('')}>
            Cancel
          </button>
        </div>
      </Modal>

      {selectedSubCategory && (
        <SubCategoryDetailsModal
          subCategory={selectedSubCategory}
          onClose={() => setSelectedSubCategory(null)}
        />
      )}
    </div>
  );
};

export default CategoryManagement;