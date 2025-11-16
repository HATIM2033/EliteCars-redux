import React, { useState } from 'react';
import './CarImageGallery.css';

const CarImageGallery = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="car-image-gallery">
      <div className="main-image">
        <img src={images[currentImageIndex]} alt="Car" />
        {images.length > 1 && (
          <>
            <button className="gallery-btn prev-btn" onClick={handlePrevImage}>
              &lt;
            </button>
            <button className="gallery-btn next-btn" onClick={handleNextImage}>
              &gt;
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="image-thumbnails">
          {images.map((image, index) => (
            <div
              key={index}
              className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
              onClick={() => setCurrentImageIndex(index)}
            >
              <img src={image} alt={`Thumbnail ${index + 1}`} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CarImageGallery;