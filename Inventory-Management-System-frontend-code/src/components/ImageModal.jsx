import React from 'react';
import './ProductDetails.css'; // Import the CSS for styling

function ImageModal({ imageUrl, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-icon" onClick={onClose}>&times;</span>
        <img src={imageUrl} alt="Zoomed" className="modal-image" />
      </div>
    </div>
  );
}

export default ImageModal;