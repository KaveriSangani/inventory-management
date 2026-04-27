import { Link } from 'react-router-dom';
import './Home.css'; // Create this CSS file
import logo from '/assests/images/logo112.jpg';
const Home = () => {
  return (
    <div className="home-container">
      {/* Header */}
      <nav className="nav-header">
  <div className="nav-content">
    <div className="logo">
      <img src={logo} alt="iHub Logo" className="logo-img" />
    </div>
    <div className="nav-links">
      <Link to="/" className="nav-link">Home</Link>
      <a href="#footer" className="nav-link" onClick={(e) => {
        e.preventDefault();
        document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' });
      }}>Contact</a>
      <Link to="/login" className="login-button">Login</Link>
    </div>
  </div>
</nav>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-wrapper">
          <div className="text">
            <div className="main-text">
            {/* /* <h1 className="hero-title">Welcome to iHub Inventory Management</h1> */ }
            <h3>Welcome To</h3>
            <h1>IHub</h1>
            <p>Inventory Management is not just about counting stock, it's about unlocking efficiency, driving produvtivity, and fueling business success.</p>

            </div>
          </div>

          
        </div>
      </main>

      {/* Footer */}
      <footer id="footer" className="main-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4 className="footer-logo">iHub</h4>
            <p className="footer-description">Empowering businesses through smart inventory solutions</p>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📞 +1 (555) 123-4567</p>
            <p>📧 support@ihub.com</p>
          </div>
          <div className="footer-section">
            <h4>Location</h4>
            <p>
              123 Inventory Street<br/>
              Tech City, TC 12345<br/>
              United States
            </p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#">📘</a>
              <a href="#">📸</a>
              <a href="#">🐦</a>
              <a href="#">💼</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 iHub. All rights reserved. | 
            <a href="#">Privacy Policy</a> • 
            <a href="#">Terms of Service</a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;