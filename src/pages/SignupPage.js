import React from 'react';
import { Link } from 'react-router-dom';
import AuthPage from '../components/auth/AuthPage';
import './AuthPage.css'; // We will create a shared CSS file for auth pages

const SignupPage = () => {
  return (
    <AuthPage 
      formType="signup"
      title="Welcome to EliteCars"
      subtitle="Your gateway to luxury vehicles"
    />
  );
};

export default SignupPage;