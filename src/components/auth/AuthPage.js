import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { loginStart, loginSuccess, loginFailure, signupStart, signupSuccess, signupFailure } from '../../features/authSlice';

const AuthPage = ({ formType, title, subtitle }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    rememberMe: false,
  });

  const { isLoading, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formType === 'login') {
      dispatch(loginStart());

      setTimeout(() => {
        if (formData.email && formData.password) {
          const user = { id: 1, name: 'John Doe', email: formData.email };
          dispatch(loginSuccess(user));
        } else {
          dispatch(loginFailure('Invalid email or password'));
        }
      }, 1000);
    } else {
      dispatch(signupStart());
      setTimeout(() => {
        if (formData.fullName && formData.email && formData.password) {
          const user = { id: Date.now(), name: formData.fullName, email: formData.email, phoneNumber: formData.phoneNumber };
          dispatch(signupSuccess(user));
        } else {
          dispatch(signupFailure('Please fill in all required fields'));
        }
      }, 1000);
    }
  };

  const isLogin = formType === 'login';
  const submitButtonText = isLogin ? 'Sign in' : 'Create account';
  const socialText = isLogin ? 'Or sign in with' : 'Or sign up with';

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-icon">
            <i className="fas fa-car"></i>
          </div>
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>

        <div className="auth-form">
          {/* Tab Switcher */}
          <div className="tab-switcher">
            <Link to="/login" className={`tab ${isLogin ? 'active' : ''}`}>Sign in</Link>
            <Link to="/signup" className={`tab ${!isLogin ? 'active' : ''}`}>Sign up</Link>
          </div>

          {error && <div className="error-message">{error}</div>}
          
          <form onSubmit={handleSubmit}>
            {isLogin ? (
              <>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
                </div>
                <div className="form-group checkbox-group">
                  <label>
                    <input type="checkbox" name="rememberMe" checked={formData.rememberMe} onChange={handleChange} />
                    Remember me
                  </label>
                </div>
                <div className="form-group">
                  <Link to="/forgot-password" className="forgot-password">Forgot password?</Link>
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="phoneNumber">Phone number</label>
                  <input type="tel" id="phoneNumber" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
                </div>
              </>
            )}
            
            <button type="submit" className="btn btn-primary" disabled={isLoading}>
              {isLoading ? 'Processing...' : submitButtonText}
            </button>
          </form>

          <div className="social-login">
            <p>{socialText}</p>
            <div className="social-buttons">
              <button className="btn btn-google">
                <i className="fab fa-google"></i> Google
              </button>
              <button className="btn btn-apple">
                <i className="fab fa-apple"></i> Apple
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;