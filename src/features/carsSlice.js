import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cars: [
    {
      id: 1,
      make: 'Mercedes',
      model: 'AMG CLE 53 4MATIC',
      year: 2024,
      transmission: 'Manual',
      fuelType: 'Diesel',
      price: 272500,
      image: '/images/mercedes-amg-cle-53.jpg',
      description: 'Experience the ultimate driving pleasure with this powerful Mercedes AMG.',
      features: [
        'Premium Sound System',
        'Leather Interior',
        'Navigation System',
        'Adaptive Cruise Control',
        'Panoramic Sunroof',
      ],
      mileage: 5000,
      location: 'New York',
    },
    {
      id: 2,
      make: 'BMW',
      model: 'Sedan',
      year: 2023,
      transmission: 'Automatic',
      fuelType: 'Electric',
      price: 287300,
      image: '/images/bmw-sedan.jpg',
      description: 'The future of driving with this luxurious BMW electric sedan.',
      features: [
        'Autopilot System',
        'Premium Sound System',
        'Leather Interior',
        'Navigation System',
        'Wireless Charging',
      ],
      mileage: 3000,
      location: 'Los Angeles',
    },
    {
      id: 3,
      make: 'Porsche',
      model: '911 Turbo S',
      year: 2021,
      transmission: 'Manual',
      fuelType: 'Gasoline',
      price: 250900,
      image: '/images/porsche-911-turbo-s.jpg',
      description: 'Unleash the power of this iconic Porsche 911 Turbo S.',
      features: [
        'Sport Exhaust System',
        'Leather Interior',
        'Navigation System',
        'Adaptive Suspension',
        'Carbon Fiber Parts',
      ],
      mileage: 8000,
      location: 'Miami',
    },
    {
      id: 4,
      make: 'Land Rover',
      model: 'Range Rover Sport SVR',
      year: 2025,
      transmission: 'Automatic',
      fuelType: 'Diesel',
      price: 315000,
      image: '/images/range-rover-sport-svr.jpg',
      description: 'Conquer any terrain with this powerful Range Rover Sport SVR.',
      features: [
        'Off-Road Package',
        'Premium Sound System',
        'Leather Interior',
        'Navigation System',
        '360° Camera',
      ],
      mileage: 1000,
      location: 'Chicago',
    },
    {
      id: 5,
      make: 'Audi',
      model: 'Q5 e tron Performance',
      year: 2025,
      transmission: 'Automatic',
      fuelType: 'Electric',
      price: 154640,
      image: '/images/audi-q5-e-tron.jpg',
      description: 'Experience the future of electric driving with this Audi Q5 e tron.',
      features: [
        'Quattro All-Wheel Drive',
        'Virtual Cockpit',
        'Bang & Olufsen Sound System',
        'Matrix LED Headlights',
        'Adaptive Air Suspension',
      ],
      mileage: 500,
      location: 'Seattle',
    },
  ],
  selectedCar: null,
  isLoading: false,
  error: null,
};

const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    setSelectedCar: (state, action) => {
      state.selectedCar = action.payload;
    },
    addCar: (state, action) => {
      state.cars.push(action.payload);
    },
    updateCar: (state, action) => {
      const { id, updatedCar } = action.payload;
      const carIndex = state.cars.findIndex((car) => car.id === id);
      if (carIndex !== -1) {
        state.cars[carIndex] = { ...state.cars[carIndex], ...updatedCar };
      }
    },
    removeCar: (state, action) => {
      const carId = action.payload;
      state.cars = state.cars.filter((car) => car.id !== carId);
    },
  },
});

export const { setSelectedCar, addCar, updateCar, removeCar } = carsSlice.actions;

export default carsSlice.reducer;