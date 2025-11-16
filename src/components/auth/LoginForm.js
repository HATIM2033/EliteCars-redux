import React from 'react';
import './AuthForm.css';

const LoginForm = ({ formData, handleChange, handleSubmit, isLoading, error }) => {
  return (
    <div className="auth-form">
      <h2>Sign In</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            Remember me
          </label>
        </div>
        
        <div className="form-group">
          <a href="#" className="forgot-password">Forgot password?</a>
        </div>
        
        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
      
      <div className="social-login">
        <p>Or sign in with</p>
        <div className="social-buttons">
          <button className="btn btn-google">Google</button>
          <button className="btn btn-apple">Apple</button>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;