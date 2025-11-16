import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import HomePage from './pages/HomePage';
import CarsPage from './pages/CarsPage';
import CarDetailsPage from './pages/CarDetailsPage';
import PurchaseAppointmentPage from './pages/PurchaseAppointmentPage';
import TestDriveAppointmentPage from './pages/TestDriveAppointmentPage';
import SellYourCarPage from './pages/SellYourCarPage';
import FavoritesPage from './pages/FavoritesPage';
import AccountPage from './pages/AccountPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cars" element={<CarsPage />} />
          <Route path="/car/:id" element={<CarDetailsPage />} />
          <Route
            path="/purchase-appointment/:carId"
            element={
              <ProtectedRoute>
                <PurchaseAppointmentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/test-drive-appointment/:carId"
            element={
              <ProtectedRoute>
                <TestDriveAppointmentPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/sell-your-car"
            element={
              <ProtectedRoute>
                <SellYourCarPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <FavoritesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/account"
            element={
              <ProtectedRoute>
                <AccountPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;