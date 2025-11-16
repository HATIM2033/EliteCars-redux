import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCar } from '../features/carsSlice';
import CarCard from '../components/cars/CarCard';
import './CarsPage.css';

const CarsPage = () => {
  const { cars } = useSelector((state) => state.cars);
  const dispatch = useDispatch();

  useEffect(() => {
    // Reset selected car when entering the cars page
    dispatch(setSelectedCar(null));
  }, [dispatch]);

  return (
    <div className="cars-page">
      <div className="container">
        <h1 className="page-title">Our Collection</h1>
        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        <div className="load-more-container">
          <button className="btn btn-outline">Load More Vehicles</button>
        </div>
      </div>
    </div>
  );
};

export default CarsPage;