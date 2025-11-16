import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/authSlice';
import './Header.css';

const Header = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
         {/* Logo on the left */}
          <Link to="/" className="logo">
            {/* The logo will now be displayed as a background image set in CSS */}
          </Link>
          {/* Navigation in the center */}
          <nav className="nav-menu">
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/cars">Cars</Link></li>
              {isAuthenticated && (
                <>
                  <li><Link to="/sell-your-car">Sell Your Car</Link></li>
                  <li><Link to="/favorites">Favorites</Link></li>
                </>
              )}
            </ul>
          </nav>

          {/* Action buttons on the right */}
          <div className="header-actions">
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="btn btn-outline">Sign In</Link>
                <Link to="/signup" className="btn btn-primary">Sign Up</Link>
              </>
            ) : (
              <>
                <Link to="/account" className="account-link">Account</Link>
                <button onClick={handleLogout} className="btn btn-outline">
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;