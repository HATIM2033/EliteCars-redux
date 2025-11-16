import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCar } from '../features/carsSlice';
import { addToFavorites, removeFromFavorites } from '../features/favoritesSlice';
import './CarDetailsPage.css';

const CarDetailsPage = () => {
  const { id } = useParams();
  const { cars, selectedCar } = useSelector((state) => state.cars);
  const { favoriteCars } = useSelector((state) => state.favorites);
  const dispatch = useDispatch();

  useEffect(() => {
    const carId = parseInt(id);
    const car = cars.find((c) => c.id === carId);
    if (car) {
      dispatch(setSelectedCar(car));
    }
  }, [id, cars, dispatch]);

  const handleToggleFavorite = () => {
    if (!selectedCar) return;
    
    const isFavorite = favoriteCars.some((car) => car.id === selectedCar.id);
    if (isFavorite) {
      dispatch(removeFromFavorites(selectedCar.id));
    } else {
      dispatch(addToFavorites(selectedCar));
    }
  };

  const isFavorite = selectedCar && favoriteCars.some((car) => car.id === selectedCar.id);

  if (!selectedCar) {
    return (
      <div className="car-details-page">
        <div className="container">
          <p>Car not found</p>
          <Link to="/cars" className="btn btn-primary">Back to Cars</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="car-details-page">
      <div className="container">
        <div className="car-details-container">
          {/* Left Column: Car Image */}
          <div className="car-image-container">
            <img src={selectedCar.image} alt={`${selectedCar.make} ${selectedCar.model}`} className="main-car-image" />
          </div>

          {/* Right Column: Car Info and Features */}
          <div className="car-info-container">
            <h1>{selectedCar.make} {selectedCar.model}</h1>
            <div className="car-price">${selectedCar.price.toLocaleString()}</div>
            
            <div className="specs-grid">
              <div className="spec-item">
                <span className="spec-label">Year:</span>
                <span className="spec-value">{selectedCar.year}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Transmission:</span>
                <span className="spec-value">{selectedCar.transmission}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Fuel Type:</span>
                <span className="spec-value">{selectedCar.fuelType}</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Mileage:</span>
                <span className="spec-value">{selectedCar.mileage.toLocaleString()} miles</span>
              </div>
            </div>
            
            <div className="car-description">
              <h2>Description</h2>
              <p>{selectedCar.description}</p>
            </div>
            
            {/* Features Sections */}
            <div className="car-features">
              <h2>Features</h2>
              <div className="features-grid">
                <div className="feature-card">
                  <h3>Technology</h3>
                  <ul>
                    <li>Premium Sound System</li>
                    <li>Navigation System</li>
                    <li>Adaptive Cruise Control</li>
                  </ul>
                </div>
                <div className="feature-card">
                  <h3>Safety</h3>
                  <ul>
                  <li>360° Camera</li>
                    <li>Autopilot System</li>
                    <li>Advanced Airbags</li>
                  </ul>
                </div>
                <div className="feature-card">
                  <h3>Interior</h3>
                  <ul>
                    <li>Leather Seats</li>
                    <li>Panoramic Sunroof</li>
                    <li>Wireless Charging</li>
                  </ul>
                </div>
                <div className="feature-card">
                  <h3>Exterior</h3>
                  <ul>
                    <li>Alloy Wheels</li>
                    <li>LED Headlights</li>
                    <li>Sport Exhaust</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="car-actions">
          <Link to={`/purchase-appointment/${selectedCar.id}`} className="btn btn-primary">
            Purchase Appointment
          </Link>
          <Link to={`/test-drive-appointment/${selectedCar.id}`} className="btn btn-outline">
            Test Drive Appointment
          </Link>
          <button
            className={`btn ${isFavorite ? 'btn-favorite-active' : 'btn-favorite'}`}
            onClick={handleToggleFavorite}
          >
            {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarDetailsPage;