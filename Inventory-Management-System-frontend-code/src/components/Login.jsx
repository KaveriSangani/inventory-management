import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await axios.post('http://localhost:8092/api/auth/signin', data);
      const roles = response.data.roles;

      // Validate selected role against user's actual roles
      if (!roles.includes(data.role)) {
        alert('You do not have permissions for the selected role');
        return;
      }

      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify({
        username: response.data.user.username,
        roles: roles,
        employee: response.data.employee,
        selectedRole: data.role
      }));

      // Redirect based on selected role
      switch(data.role) {
        case 'ROLE_ADMIN':
          navigate('/admin-dashboard');
          break;
        case 'ROLE_PRODUCT_SPECIALIST':
          navigate('/product-specialist-dashboard');
          break;
        case 'ROLE_USER':
          navigate('/billing');
          break;
        default:
          navigate('/');
      }
    } catch (error) {
      console.error('Login failed:', error.response?.data);
      alert(error.response?.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="login-containr">
      <div className="body">
        <div className="login-content">
          <div className="login-frm">
            <Link to="/" className="back-button">← Back</Link>
            <div className="logo"></div>
            <h2>WELCOME To IHUB</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-group">
                <label>Username: </label>
                <input
                  {...register('username', { 
                    required: 'Username is required',
                    pattern: {
                      value: /^[a-zA-Z0-9_]{3,20}$/,
                      message: 'Username must be 3-20 characters (letters, numbers, underscores)'
                    }
                  })}
                />
                {errors.username && <p className="error">{errors.username.message}</p>}
              </div>

              <div className="form-group">
                <label>Password: </label>
                <input
                  type="password"
                  {...register('password', { 
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                />
                {errors.password && <p className="error">{errors.password.message}</p>}
              </div>

              <div className="form-group">
                <label>Role: </label>
                <select
                  {...register('role', { required: 'Please select your role' })}
                  className="role-select"
                >
                  <option value="">Select Role</option>
                  <option value="ROLE_ADMIN">Administrator</option>
                  <option value="ROLE_PRODUCT_SPECIALIST">Product Specialist</option>
                  <option value="ROLE_USER">Cashier</option>
                </select>
                {errors.role && <p className="error">{errors.role.message}</p>}
              </div>

              <button type="submit" className="login-button">
                Sign In
              </button>
            </form>

            <div className="footer-text">
              <p>Contact your administrator for account access</p>
            </div>
          </div>
          <div className="login-img"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;