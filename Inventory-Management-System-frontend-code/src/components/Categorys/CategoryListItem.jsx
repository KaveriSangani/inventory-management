import React, { useState } from 'react';
import './CategoryManagement.css';

const CategoryListItem = ({ 
  category, 
  onAddSubCategory, 
  onDeleteCategory, 
  onManageSubCategory 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSubCategory, setNewSubCategory] = useState({
    subCatId: '',
    subCatName: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddSubCategory(category.catId, newSubCategory);
    setNewSubCategory({ subCatId: '', subCatName: '' });
    setShowAddForm(false);
  };

  return (
    <div className="category-card">
      <div className="category-header">
        <div className="category-info" onClick={() => setIsExpanded(!isExpanded)}>
          <h3>{category.catName}</h3>
          <span className="toggle-icon">{isExpanded ? '▼' : '▶'}</span>
        </div>
        <div className="category-actions">
          <button 
            className="icon-button"
            onClick={(e) => {
              e.stopPropagation();
              setShowAddForm(!showAddForm);
              if (!isExpanded) setIsExpanded(true);
            }}
            title="Add Subcategory"
          >
            <i className="fas fa-plus-circle"></i>
          </button>
          <button 
            className="icon-button delete"
            onClick={(e) => {
              e.stopPropagation();
              onDeleteCategory(category.catId);
            }}
            title="Delete Category"
          >
            <i className="fas fa-trash-alt"></i>
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="subcategory-section">
          {showAddForm && (
            <form onSubmit={handleSubmit} className="subcategory-form">
              <div className="form-row">
                <input
                  placeholder="Subcategory ID"
                  value={newSubCategory.subCatId}
                  onChange={e => setNewSubCategory({...newSubCategory, subCatId: e.target.value})}
                  required
                />
                <input
                  placeholder="Name"
                  value={newSubCategory.subCatName}
                  onChange={e => setNewSubCategory({...newSubCategory, subCatName: e.target.value})}
                  required
                />
                <div className="form-buttons">
                  <button 
                    type="submit" 
                    className="icon-button confirm"
                    disabled={!newSubCategory.subCatId || !newSubCategory.subCatName}
                    title="Add Subcategory"
                  >
                    <i className="fas fa-check"></i>
                  </button>
                  <button 
                    type="button" 
                    className="icon-button cancel"
                    onClick={() => setShowAddForm(false)}
                    title="Cancel"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            </form>
          )}

<div className="subcategory-list">
  {category.subCategories?.length > 0 ? (
    category.subCategories.map(sub => (
      <div 
        key={sub.subCatId} 
        className="subcategory-item clickable"
        onClick={(e) => {
          e.stopPropagation();
          // This is where we add the click handler
          onManageSubCategory(sub);
        }}
      >
        <span>{sub.subCatName}</span>
      </div>
    ))
  ) : (
    <p className="no-subcategories">No subcategories found</p>
  )}
</div>
        </div>
      )}
    </div>
  );
};

export default CategoryListItem;