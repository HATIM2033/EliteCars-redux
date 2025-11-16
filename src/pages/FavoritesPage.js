import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import CarCard from '../components/cars/CarCard';
import './FavoritesPage.css';

const FavoritesPage = () => {
  const { favoriteCars } = useSelector((state) => state.favorites);

  return (
    <div className="favorites-page">
      <div className="container">
        <h1 className="page-title">Your Favorite Cars</h1>
        {favoriteCars.length === 0 ? (
          <div className="empty-favorites">
            <p>You haven't added any cars to your favorites yet.</p>
            <Link to="/cars" className="btn btn-primary">Browse Cars</Link>
          </div>
        ) : (
          <div className="cars-grid">
            {favoriteCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;