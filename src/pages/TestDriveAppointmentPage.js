import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedCar } from '../features/carsSlice';
import { addTestDriveAppointment } from '../features/appointmentsSlice';
import AppointmentForm from '../components/forms/AppointmentForm';
import './AppointmentPage.css';

const TestDriveAppointmentPage = () => {
  const { id } = useParams();
  const { cars, selectedCar } = useSelector((state) => state.cars);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const carId = parseInt(id);
    const car = cars.find((c) => c.id === carId);
    if (car) {
      dispatch(setSelectedCar(car));
    }
  }, [id, cars, dispatch]);

  const handleSubmit = (formData) => {
    if (!selectedCar) return;
    
    const appointment = {
      id: Date.now(),
      carId: selectedCar.id,
      carMake: selectedCar.make,
      carModel: selectedCar.model,
      type: 'test-drive',
      ...formData,
    };
    
    dispatch(addTestDriveAppointment(appointment));
    navigate('/account');
  };

  if (!selectedCar) {
    return <div className="appointment-page"><p>Car not found</p></div>;
  }

  return (
    <div className="appointment-page">
      <div className="container">
        <div className="appointment-content">
          <div className="appointment-image-column">
            <img src={selectedCar.image} alt={`${selectedCar.make} ${selectedCar.model}`} />
          </div>
          <div className="appointment-form-column">
            <AppointmentForm
              onSubmit={handleSubmit}
              submitButtonText="Test Drive" // This controls the title
              carInfo={`${selectedCar.make} ${selectedCar.model}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDriveAppointmentPage;