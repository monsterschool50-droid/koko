import React from 'react';
import './PromoSlider.css';

import slideImg1 from '../assets/Big green egg 2.png';
import slideImg2 from '../assets/Frame 384 1.png';
import slideImg3 from '../assets/Big green egg 4.png';

function PromoSlider() {
  return (
    <section className="promo-slider">
      <img src={slideImg1} alt="Promo 1" />
      <img src={slideImg2} alt="Promo 2" />
      <img src={slideImg3} alt="Promo 3" />
     
    </section>
  );
}

export default PromoSlider;