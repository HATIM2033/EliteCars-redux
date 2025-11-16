import React from 'react';
import './AccountInfo.css';

const AccountInfo = ({ user }) => {
  return (
    <div className="account-info">
      <h2>Account Information</h2>
      <div className="info-card">
        <div className="info-item">
          <span className="info-label">Name:</span>
          <span className="info-value">{user?.name || 'N/A'}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">{user?.email || 'N/A'}</span>
        </div>
        {user?.phoneNumber && (
          <div className="info-item">
            <span className="info-label">Phone:</span>
            <span className="info-value">{user.phoneNumber}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AccountInfo;