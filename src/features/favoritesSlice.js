import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favoriteCars: [],
  isLoading: false,
  error: null,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action) => {
      const car = action.payload;
      const exists = state.favoriteCars.some((favoriteCar) => favoriteCar.id === car.id);
      if (!exists) {
        state.favoriteCars.push(car);
      }
    },
    removeFromFavorites: (state, action) => {
      const carId = action.payload;
      state.favoriteCars = state.favoriteCars.filter((car) => car.id !== carId);
    },
    clearFavorites: (state) => {
      state.favoriteCars = [];
    },
  },
});

export const { addToFavorites, removeFromFavorites, clearFavorites } = favoritesSlice.actions;

export default favoritesSlice.reducer;