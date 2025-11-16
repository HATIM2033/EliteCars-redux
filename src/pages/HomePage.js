// src/pages/HomePage.js

import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import CarCard from '../components/cars/CarCard';
import './HomePage.css';

const HomePage = () => {
  const { cars } = useSelector((state) => state.cars);
  const featuredCars = cars.slice(0, 3);

  return (
    <div className="home-page">

      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Discover Elite Vehicles</h1>
          <p>Experience luxury and performance with our exclusive collection of premium cars</p>

          <div className="search-container">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search for your dream car (e.g., 'Porsche', 'Electric')..."
            />
            <button className="search-button">Search</button>
          </div>

          <div className="hero-buttons">
            <Link to="/cars" className="btn btn-primary btn-large">
              View Our Collection
            </Link>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <h2 className="section-title">Featured Vehicles</h2>

          <div className="featured-cars-grid">
            {featuredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>

          <div className="view-all-container">
            <Link to="/cars" className="btn btn-outline">
              View All Vehicles
            </Link>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container">
          <h2>Stay Informed</h2>
          <p>Subscribe to our newsletter to receive updates on new arrivals and exclusive offers</p>
          <form className="newsletter-form">
            <input type="email" className="newsletter-input" placeholder="Enter your email" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
