
import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Register.css'; // Create this CSS file

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [serverError, setServerError] = React.useState('');

  const onSubmit = async (formData) => {
    try {
      setServerError('');
      
      const requestData = {
        username: formData.username.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        roles: [formData.role]
      };

      console.log('Sending registration data:', requestData);

      const response = await axios.post('http://localhost:8092/api/auth/signup', requestData, { 
        withCredentials: true,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log('Registration response:', response.data);

      // Store authentication data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));

      // Get roles from response
      const userRoles = Array.isArray(response.data.roles) 
        ? response.data.roles 
        : [response.data.roles];

      // Redirect based on role
      if (userRoles.includes('ROLE_ADMIN')) {
        navigate('/admin-dashboard');
      } else if(userRoles.includes('ROLE_USER')) {
        navigate('/billing');
      }
       // Remove the token storage and role-based navigation
       if (response.status === 200) {
        navigate('/verify-email-sent');
      }


    } catch (error) {
        console.error('Registration error:', error);
        let errorMessage = 'Registration failed. Please try again.';
        
        if (error.response) {
            // Handle structured JSON errors
            if (error.response.data && typeof error.response.data === 'object') {
                errorMessage = error.response.data.message || 
                             error.response.data.error ||
                             JSON.stringify(error.response.data);
            } 
            // Handle string errors
            else if (typeof error.response.data === 'string') {
                errorMessage = error.response.data;
            }
            
            // Specific case handling
            if (error.response.status === 400) {
                if (errorMessage.toLowerCase().includes("username")) {
                    errorMessage = "Username already exists";
                }
                if (errorMessage.toLowerCase().includes("email")) {
                    errorMessage = "Email already registered";
                }
            }
        }
        
        setServerError(errorMessage);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">Create Account</h2>
        
        {serverError && (
          <div className="server-error">
            ⚠️ {serverError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="register-form">
          <div className="form-group">
            <label>Username</label>
            <input
              {...register('username', { 
                required: 'Username is required',
                minLength: {
                  value: 3,
                  message: "Username must be at least 3 characters"
                }
              })}
              placeholder="Enter username"
            />
            {errors.username && <p className="error-message">{errors.username.message}</p>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              {...register('email', { 
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address"
                }
              })}
              placeholder="example@domain.com"
            />
            {errors.email && <p className="error-message">{errors.email.message}</p>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              {...register('password', { 
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters"
                },
                validate: value => /[A-Z]/.test(value) || 'At least one uppercase letter',
              })}
              placeholder="••••••••"
            />
            {errors.password && <p className="error-message">{errors.password.message}</p>}
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              {...register('role', { required: 'Role is required' })}
            >
              <option value="">Select Role</option>
              <option value="ROLE_USER">Cashier</option>
              <option value="ROLE_ADMIN">Admin</option>
              <option value="ROLE_PRODUCT_SPECIALIST">Product Specialist</option>
            </select>
            {errors.role && <p className="error-message">{errors.role.message}</p>}
          </div>

          <button type="submit" className="register-button">
            Create Account
          </button>
        </form>

        <div className="login-link">
          <p>
            Already have an account?{' '}
            <Link to="/">Sign in here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;