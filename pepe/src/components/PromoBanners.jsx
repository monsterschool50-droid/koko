

import React from 'react';
import './PromoBanners.css'; 
import promoImgTips from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (5).png';
import promoImgCart from '../assets/metal-cart-with-two-red-cubes 1.png';

function PromoBanners() {
  return (
    <section className="promo-banners-section">
     
      <a href="#" className="promo-banner">
        <h2>Советы и обзоры</h2>
        <img src={promoImgTips} alt="Советы" />
      </a>
      
     
      <a href="#" className="promo-banner">
        <h2>Акции</h2>
        <img src={promoImgCart} alt="Акции" />
      </a>
    </section>
  );
}

export default PromoBanners;