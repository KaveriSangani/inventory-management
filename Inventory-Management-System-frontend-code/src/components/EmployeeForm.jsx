// EmployeeForm.js (updated)
import { useState, useEffect } from 'react';
import './EmployeeForm.css';

const EmployeeForm = ({ employee, onClose, onSubmit }) => {
  const sanitizeEmployee = (emp) => ({
    name: emp?.name || '',
    email: emp?.email || '',
    gender: emp?.gender || 'Male',
    contact: emp?.contact || '',
    address: emp?.address || '',
    joiningDate: emp?.joiningDate || '',
    role: emp?.role || 'Staff',
    username: emp?.username || '',
    password: emp?.password || '',
  });

  const initialFormState = employee || {
    name: '',
    email: '',
    gender: 'Male',
    contact: '',
    address: '',
    joiningDate: '',
    role: 'Staff',
    username: '',
    password: '',
  };

  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    if (!formData.email) newErrors.email = 'Email is required'; // Add email validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!emailRegex.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!phoneRegex.test(formData.contact)) newErrors.contact = 'Invalid phone number';
    if (!formData.joiningDate) newErrors.joiningDate = 'Joining date is required';
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (formData.role !== 'Admin' && !formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    // Add password complexity check
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  if (!passwordRegex.test(formData.password)) {
    setErrors(prev => ({
      ...prev,
      password: 'Password must be at least 8 characters with letters and numbers'
    }));
    return;
  }

  setIsSubmitting(true);
  try {
    await onSubmit(formData);
  } finally {
    setIsSubmitting(false);
  }
   
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  useEffect(() => {
    setFormData(initialFormState);
  }, [employee]);

  return (
    <div className="modal">
      <div className="modal-content">
        <button className="close-button" onClick={onClose}>
          &times;
          <span className="tooltip">Close</span>
        </button>

        <h2 className="form-title">
          {employee ? '✏️ Edit Employee' : '➕ Add New Employee'}
        </h2>

        <form onSubmit={handleSubmit} className="employee-form">
          <div className="form-grid">
            {/* Name Field */}
            <div className={`form-group ${errors.name ? 'error' : ''}`}>
              <label>Full Name <span className="required">*</span></label>
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
                placeholder="John Doe"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            {/* Email Field */}
            <div className={`form-group ${errors.email ? 'error' : ''}`}>
              <label>Email <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                placeholder="john@example.com" required 
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            {/* Contact Field */}
            <div className={`form-group ${errors.contact ? 'error' : ''}`}>
              <label>Contact <span className="required">*</span></label>
              <input
                type="tel"
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                className="form-input"
                placeholder="9876543210"
                maxLength="10"
              />
              {errors.contact && <span className="error-message">{errors.contact}</span>}
            </div>

            {/* Gender Field */}
            <div className="form-group">
              <label>Gender <span className="required">*</span></label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleInputChange}
                className="form-input"
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            {/* Joining Date */}
            <div className={`form-group ${errors.joiningDate ? 'error' : ''}`}>
              <label>Joining Date <span className="required">*</span></label>
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleInputChange}
                className="form-input"
              />
              {errors.joiningDate && <span className="error-message">{errors.joiningDate}</span>}
            </div>

            {/* Role Field */}
            <div className="form-group">
              <label>Role <span className="required">*</span></label>
              <select
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                className="form-input"
              >
                <option>Admin</option>
                <option>Cashier</option>
                <option>Staff</option>
                <option>Product Specialist</option>
                <option>HR</option>
              </select>
            </div>

            {/* Address Field */}
            <div className="form-group full-width">
              <label>Address <span className="required">*</span></label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Enter full address..."
                rows="3"
              />
            </div>

            {/* Username Field */}
            <div className={`form-group ${errors.username ? 'error' : ''}`}>
              <label>Username <span className="required">*</span></label>
              <input
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                className="form-input"
                placeholder="johndoe123"
              />
              {errors.username && <span className="error-message">{errors.username}</span>}
            </div>

            {/* Password Field */}
            <div className={`form-group ${errors.password ? 'error' : ''}`}>
              <label>
                Password 
                {formData.role !== 'Admin' && <span className="required">*</span>}
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="form-input"
                placeholder="••••••••"
                // disabled={formData.role === 'Admin'}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
          </div>

          <button 
            type="submit" 
            className="submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="spinner"></div>
            ) : employee ? (
              'Update Employee'
            ) : (
              'Create Employee'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployeeForm;