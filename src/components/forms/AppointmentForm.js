import React, { useState } from 'react';
import './AppointmentForm.css';

const AppointmentForm = ({ onSubmit, submitButtonText, carInfo }) => {
  const [formData, setFormData] = useState({
    date: '',
    timeOfDay: 'morning',
    letter: '',
    fullName: '',
    email: '',
    phoneNumber: '',
    acceptTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.acceptTerms) {
      alert('You must accept the terms and conditions.');
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="appointment-form-wrapper">
      <h1>{submitButtonText.includes('Buy') ? 'Buy it by Yourself' : 'Try New Yourself'}</h1>
      <p className="car-model-info">{submitButtonText.includes('Buy') ? 'Book the car you want to buy' : 'Test the car you want'}</p>
      <p className="car-name">{carInfo}</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="date">Choose the date</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Time of Day</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="timeOfDay"
                value="morning"
                checked={formData.timeOfDay === 'morning'}
                onChange={handleChange}
              />
              Morning
            </label>
            <label>
              <input
                type="radio"
                name="timeOfDay"
                value="afternoon"
                checked={formData.timeOfDay === 'afternoon'}
                onChange={handleChange}
              />
              Afternoon
            </label>
            <label>
              <input
                type="radio"
                name="timeOfDay"
                value="evening"
                checked={formData.timeOfDay === 'evening'}
                onChange={handleChange}
              />
              Evening
            </label>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="letter">Letter (the information of the car...)</label>
          <textarea
            id="letter"
            name="letter"
            value={formData.letter}
            onChange={handleChange}
            rows="4"
          ></textarea>
        </div>
        
        <div className="form-group">
          <label htmlFor="fullName">Full name</label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="email">Enter your Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="phoneNumber">Enter your Phone Number</label>
          <input
            type="tel"
            id="phoneNumber"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
            />
            I accept the terms and conditions
          </label>
        </div>
        
        <button type="submit" className="btn-send">Send</button>
      </form>
    </div>
  );
};

export default AppointmentForm;