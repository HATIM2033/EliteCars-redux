import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/authSlice';
import carsReducer from '../features/carsSlice';
import appointmentsReducer from '../features/appointmentsSlice';
import favoritesReducer from '../features/favoritesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cars: carsReducer,
    appointments: appointmentsReducer,
    favorites: favoritesReducer,
  },
});