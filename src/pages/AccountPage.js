import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import AccountInfo from '../components/user/AccountInfo';
import './AccountPage.css';

const AccountPage = () => {
  const { user } = useSelector((state) => state.auth);
  const { purchaseAppointments, testDriveAppointments } = useSelector((state) => state.appointments);

  return (
    <div className="account-page">
      <div className="container">
        <h1 className="page-title">My Account</h1>
        <div className="account-content">
          <AccountInfo user={user} />
          
          <div className="account-section">
            <h2>My Appointments</h2>
            <div className="appointments-tabs">
              <div className="tab-content">
                <h3>Purchase Appointments</h3>
                {purchaseAppointments.length === 0 ? (
                  <p>You don't have any purchase appointments.</p>
                ) : (
                  <div className="appointments-list">
                    {purchaseAppointments.map((appointment) => (
                      <div key={appointment.id} className="appointment-card">
                        <h4>{appointment.carMake} {appointment.carModel}</h4>
                        <p>Date: {appointment.date}</p>
                        <p>Time: {appointment.timeOfDay}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="tab-content">
                <h3>Test Drive Appointments</h3>
                {testDriveAppointments.length === 0 ? (
                  <p>You don't have any test drive appointments.</p>
                ) : (
                  <div className="appointments-list">
                    {testDriveAppointments.map((appointment) => (
                      <div key={appointment.id} className="appointment-card">
                        <h4>{appointment.carMake} {appointment.carModel}</h4>
                        <p>Date: {appointment.date}</p>
                        <p>Time: {appointment.timeOfDay}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="account-section">
            <Link to="/sell-your-car" className="btn btn-primary">Sell Another Car</Link>
            <Link to="/favorites" className="btn btn-outline">View Favorites</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;