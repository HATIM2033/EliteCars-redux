import React from 'react';
import { Link } from 'react-router-dom';
import AuthPage from '../components/auth/AuthPage';
import './AuthPage.css'; // We will create a shared CSS file for auth pages

const LoginPage = () => {
  return (
    <AuthPage 
      formType="login"
      title="Welcome to EliteCars"
    />
  );
};

export default LoginPage;