

import React from 'react';
import './WeberBrand.css'; 
import weberImg from '../assets/4404d140947703cc3ad911dd9c7e3352 1.png';

function WeberBrand() {
  return (
    <section className="weber-brand-section">
      <div className="section-header">
        <h2>Торговая марка WEBER</h2>
      </div>
      <div className="weber-brand-content">
        <div className="weber-image-slider">
          <img src={weberImg} alt="Weber" />
        
        </div>
        <div className="weber-text-content">
          <p>Интернет-магазин «WHOGRILL» («КТОГРИЛЬ») в Москве и Санкт-Петербурге предлагает вам купить мангалы производства американской компании «Weber Stephen Products Co», а также заказать аксессуары, необходимые для приготовления сочных и аппетитных блюд из мяса.</p>
          <p>Продажа профессиональных барбекюшниц Weber осуществляется организацией, представляющей всемирно-популярного производителя. Это означает, что вы можете купить лучшие грили и барбекю в нашем интернет-магазине по хорошим ценам.</p>
        </div>
      </div>
      <div className="slider-dots">
        <span className="dot active"></span>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </section>
  );
}

export default WeberBrand;