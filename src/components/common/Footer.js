import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <div className="footer-section footer-about">

            <div className="footer-logo"></div>
            <h3>
            <p>The world's premier marketplace for luxury and exotic vehicles. Connecting discerning buyers with exceptional automobiles since 2025.</p>
            </h3>
          </div>

<div className="footer-section footer-contact">
  <h1>Contact Us</h1>
  <h2>
  <ul className="contact-list">
    <li>
     <p> <i className="fas fa-envelope"></i>contact@elitecars.com</p>
    </li>
    <li>
      <p><i className="fas fa-phone"></i>08000 0008</p>
    </li>
    <li>
      <p><i className="fab fa-instagram"></i>Elite_Cars</p>
    </li>
    <li>
      <p><i className="fab fa-facebook"></i>Elite Cars</p>
    </li>
    <li>
      <p><i className="fab fa-twitter"></i>EliteCars</p>
    </li>
  </ul>
  </h2>
</div>
           
          <div className="footer-section footer-location">
            <h1>Our Location</h1>
            <p>IMMEUBLE HICHAM 313 AVENUE HASSAN II, AGADIR</p>
            <div className="map-container">

              <div className="map-image"></div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Elite Cars. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;