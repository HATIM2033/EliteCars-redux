import React from 'react';
import CarImageGallery from './CarImageGallery';
import './CarDetails.css';

const CarDetails = ({ car }) => {
  return (
    <div className="car-details">
      <div className="car-images">
        <CarImageGallery images={[car.image]} />
      </div>
      <div className="car-specs">
        <h1>{car.make} {car.model}</h1>
        <div className="price">${car.price.toLocaleString()}</div>
        
        <div className="specs-grid">
          <div className="spec-item">
            <span className="spec-label">Year:</span>
            <span className="spec-value">{car.year}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Transmission:</span>
            <span className="spec-value">{car.transmission}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Fuel Type:</span>
            <span className="spec-value">{car.fuelType}</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Mileage:</span>
            <span className="spec-value">{car.mileage.toLocaleString()} miles</span>
          </div>
          <div className="spec-item">
            <span className="spec-label">Location:</span>
            <span className="spec-value">{car.location}</span>
          </div>
        </div>
        
        <div className="car-description">
          <h2>Description</h2>
          <p>{car.description}</p>
        </div>
        
        <div className="car-features">
          <h2>Features</h2>
          <ul>
            {car.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;