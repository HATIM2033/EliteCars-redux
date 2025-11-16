import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  purchaseAppointments: [],
  testDriveAppointments: [],
  isLoading: false,
  error: null,
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addPurchaseAppointment: (state, action) => {
      state.purchaseAppointments.push(action.payload);
    },
    addTestDriveAppointment: (state, action) => {
      state.testDriveAppointments.push(action.payload);
    },
    updatePurchaseAppointment: (state, action) => {
      const { id, updatedAppointment } = action.payload;
      const appointmentIndex = state.purchaseAppointments.findIndex(
        (appointment) => appointment.id === id
      );
      if (appointmentIndex !== -1) {
        state.purchaseAppointments[appointmentIndex] = {
          ...state.purchaseAppointments[appointmentIndex],
          ...updatedAppointment,
        };
      }
    },
    updateTestDriveAppointment: (state, action) => {
      const { id, updatedAppointment } = action.payload;
      const appointmentIndex = state.testDriveAppointments.findIndex(
        (appointment) => appointment.id === id
      );
      if (appointmentIndex !== -1) {
        state.testDriveAppointments[appointmentIndex] = {
          ...state.testDriveAppointments[appointmentIndex],
          ...updatedAppointment,
        };
      }
    },
    cancelPurchaseAppointment: (state, action) => {
      const appointmentId = action.payload;
      state.purchaseAppointments = state.purchaseAppointments.filter(
        (appointment) => appointment.id !== appointmentId
      );
    },
    cancelTestDriveAppointment: (state, action) => {
      const appointmentId = action.payload;
      state.testDriveAppointments = state.testDriveAppointments.filter(
        (appointment) => appointment.id !== appointmentId
      );
    },
  },
});

export const {
  addPurchaseAppointment,
  addTestDriveAppointment,
  updatePurchaseAppointment,
  updateTestDriveAppointment,
  cancelPurchaseAppointment,
  cancelTestDriveAppointment,
} = appointmentsSlice.actions;

export default appointmentsSlice.reducer;