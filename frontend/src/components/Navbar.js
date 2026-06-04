import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, clearAuthData, getUserInfo } from '../services/auth';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const authenticated = isAuthenticated();
  const userInfo = getUserInfo();

  const handleLogout = () => {
    clearAuthData();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          NovaCart
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          {authenticated ? (
            <>
              <li className="nav-item">
                <Link to="/cart" className="nav-link">Cart</Link>
              </li>
              <li className="nav-item">
                <span className="nav-user">Hello, {userInfo.name}</span>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="nav-btn">Logout</button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">Login</Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-link">Register</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
