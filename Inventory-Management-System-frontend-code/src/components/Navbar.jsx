import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
const Navbar = () => {
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [userDetails, setUserDetails] = useState(null);
  const [showCalculator, setShowCalculator] = useState(false);
  const [calcInput, setCalcInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  const loadUserDetails = async () => {
    try {
      const token = localStorage.getItem('token');
      const storedUser = JSON.parse(localStorage.getItem('user'));

      if (storedUser && storedUser.username) {
        const response = await fetch(
          `http://localhost:8092/api/employees/username/${storedUser.username}`,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );

        if (response.ok) {
          const employeeData = await response.json();
          setUserDetails(employeeData);
          localStorage.setItem('user', JSON.stringify({
            ...storedUser,
            employee: employeeData
          }));
        } else {
          setUserDetails(storedUser.employee || {});
        }
      }
    } catch (error) {
      console.error('Error fetching user details:', error);
      const storedUser = JSON.parse(localStorage.getItem('user'));
      if (storedUser) setUserDetails(storedUser.employee || {});
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadUserDetails();
  }, []); // Empty dependency array = runs on mount

  const handleCalcButton = (value) => {
    if (value === '=') {
      try {
        const sanitizedInput = calcInput.replace(/[^-()\d/*+. ]/g, '');
        const result = eval(sanitizedInput);
        setCalcInput(result.toString());
      } catch (error) {
        setCalcInput('Error');
      }
    } else if (value === 'C') {
      setCalcInput('');
    } else {
      setCalcInput(prev => prev + value);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (showProfileModal && !e.target.closest('.modal-content')) {
        setShowProfileModal(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [showProfileModal]);

  return (
    <nav className="admin-navbar2">
      <div className="navbar-left">
      <img src="/assests/images/logo112.jpg" alt="Logo" className="navbar-logo" /> {/* Add your logo here */}

      </div>
      <div className="navbar-right">
        <div className="profile-section" onClick={() => setShowProfileModal(true)}>
          <div className="profile-symbol">
            {userDetails?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="profile-info">
            <span className="user-name">{userDetails?.name || 'User'}</span>
            <span className="user-role">{userDetails?.role || 'Role'}</span>
          </div>
        </div>

        {userDetails?.role === 'Cashier' && (
          <div className="calculator-container">
            <button
              className="calculator-icon"
              onClick={() => setShowCalculator(!showCalculator)}
            >
              🧮
            </button>

            {showCalculator && (
              <div className="calculator-modal">
                <div className="calculator-display">
                  {calcInput || '0'}
                </div>
                <div className="calculator-buttons">
                  <button onClick={() => handleCalcButton('7')}>7</button>
                  <button onClick={() => handleCalcButton('8')}>8</button>
                  <button onClick={() => handleCalcButton('9')}>9</button>
                  <button onClick={() => handleCalcButton('+')}>+</button>
                  <button onClick={() => handleCalcButton('4')}>4</button>
                  <button onClick={() => handleCalcButton('5')}>5</button>
                  <button onClick={() => handleCalcButton('6')}>6</button>
                  <button onClick={() => handleCalcButton('-')}>-</button>
                  <button onClick={() => handleCalcButton('1')}>1</button>
                  <button onClick={() => handleCalcButton('2')}>2</button>
                  <button onClick={() => handleCalcButton('3')}>3</button>
                  <button onClick={() => handleCalcButton('*')}>*</button>
                  <button onClick={() => handleCalcButton('0')}>0</button>
                  <button onClick={() => handleCalcButton('.')}>.</button>
                  <button onClick={() => handleCalcButton('C')}>C</button>
                  <button onClick={() => handleCalcButton('/')}>/</button>
                  <button onClick={() => handleCalcButton('=')}>=</button>
                </div>
              </div>
            )}
          </div>
        )}

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

        {showProfileModal && (
          <div className="profile-modal">
            <div className="modal-content">
              <h3>User Profile</h3>
              <div className="profile-details">
                <div className="detail-item">
                  <label>Name:</label>
                  <p>{userDetails?.name || 'N/A'}</p>
                </div>
                <div className="detail-item">
                  <label>Email:</label>
                  <p>{userDetails?.email || 'N/A'}</p>
                </div>
                <div className="detail-item">
                  <label>Contact:</label>
                  <p>{userDetails?.contact || 'N/A'}</p>
                </div>
                <div className="detail-item">
                  <label>Role:</label>
                  <p>{userDetails?.role || 'N/A'}</p>
                </div>
                <div className="detail-item">
                  <label>Joined Date:</label>
                  <p>{userDetails?.doj || 'N/A'}</p>
                </div>
              </div>
              <button
                className="close-btn"
                onClick={() => setShowProfileModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;