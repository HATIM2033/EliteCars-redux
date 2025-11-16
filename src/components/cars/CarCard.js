import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToFavorites, removeFromFavorites } from '../../features/favoritesSlice';
import './CarCard.css';

const CarCard = ({ car }) => {
  const dispatch = useDispatch();
  const { favoriteCars } = useSelector((state) => state.favorites);

  // Check if the current car is already in the favorites list
  const isFavorite = favoriteCars.some((favoriteCar) => favoriteCar.id === car.id);

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFromFavorites(car.id));
    } else {
      dispatch(addToFavorites(car));
    }
  };

  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.image} alt={`${car.make} ${car.model}`} />
        {/* --- THIS IS THE NEW HEART BUTTON --- */}
        <button className="favorite-btn" onClick={handleToggleFavorite} aria-label="Add to favorites">
          <i className={isFavorite ? 'fas fa-heart' : 'far fa-heart'}></i>
        </button>
      </div>
      <div className="car-info">
        <h3>{car.make} {car.model}</h3>
        <p>Year: {car.year}</p>
        <p>Transmission: {car.transmission}</p>
        <p>Fuel Type: {car.fuelType}</p>
        <p className="car-price">${car.price.toLocaleString()}</p>
        <Link to={`/car/${car.id}`} className="btn btn-primary">
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CarCard;