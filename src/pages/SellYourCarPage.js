import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addCar } from '../features/carsSlice';
import SellCarForm from '../components/forms/SellCarForm';
import './SellYourCarPage.css';

const SellYourCarPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (formData) => {
    const newCar = {
      id: Date.now(),
      ...formData,
      price: parseFloat(formData.price),
      year: parseInt(formData.year),
      mileage: parseInt(formData.mileage),
    };
    
    dispatch(addCar(newCar));
    navigate('/cars');
  };

  return (
    <div className="sell-your-car-page">
      <div className="container">
        <h1>Sell Your Car</h1>
        <div className="sell-car-content">
          <div className="sell-car-info">
            <h2>List Your Luxury Car with Us</h2>
            <p>Join our exclusive marketplace and connect with discerning buyers who appreciate quality and performance.</p>
          </div>
          <SellCarForm onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
};

export default SellYourCarPage;