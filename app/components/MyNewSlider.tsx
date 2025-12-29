'use client'; 

import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css'; // Core Swiper styles
import 'swiper/css/pagination'; // Pagination styles (si vous l'utilisez)
import 'swiper/css/navigation'; // Navigation styles (si vous l'utilisez)
import 'swiper/css/autoplay'; // Autoplay styles (si vous l'utilisez)

// Import required modules
import { Pagination, Navigation, Autoplay } from 'swiper/modules';

interface MyNewSliderProps {
  images: {
    src: string;
    alt: string;
    legend?: string; // Légende optionnelle
  }[];
}

const MyNewSlider: React.FC<MyNewSliderProps> = ({ images }) => {
  if (!images || images.length === 0) {
    return <p>Aucune image à afficher dans le nouveau slider.</p>;
  }

  return (
    <div className="new-slider-container">
      <Swiper
        // Modules à activer pour ce Swiper (pagination, navigation, autoplay)
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={30} // Espace entre les slides
        slidesPerView={1} // Nombre de slides visibles à la fois
        navigation={true} // Active les flèches de navigation
        pagination={{ clickable: true }} // Active la pagination cliquable
        autoplay={{
          delay: 4000, // Délai entre les slides (4 secondes)
          disableOnInteraction: false, // Ne désactive pas l'autoplay si l'utilisateur interagit
        }}
        loop={true} // Active le mode boucle
        className="mySwiper" // Une classe pour styliser si nécessaire
        style={{
          '--swiper-navigation-color': '#000', // Couleur des flèches
          '--swiper-pagination-color': '#000', // Couleur des points de pagination
        } as React.CSSProperties} // Cast nécessaire pour les variables CSS personnalisées
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div style={{ textAlign: 'center' }}>
              <img
                src={image.src}
                alt={image.alt}
                style={{
                  width: '90%', 
                  maxHeight: '600px', // Hauteur maximale pour éviter les débordements
                  objectFit: 'fill', // Pour garder les proportions de l'image
                }}
              />
              {image.legend && (
                <p className="swiper-slide-legend" style={{
                  marginTop: '10px',
                  fontSize: '1.1rem',
                  color: '#333'
                }}>
                  {image.legend}
                </p>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MyNewSlider;