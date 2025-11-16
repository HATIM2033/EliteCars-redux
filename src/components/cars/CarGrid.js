import React from 'react';
import CarCard from './CarCard';

export default function CarGrid({ cars = [] }) {
  if (!cars.length) return <div className="car-grid empty">No cars found.</div>;

  return (
    <div className="car-grid">
      {cars.map(car => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
