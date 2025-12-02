

import React from 'react';
import './HeroBanner.css'; 

function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-content">
        <h1>Лучший подарок<br />BIG GREEN EGG</h1>
        <ul>
          <li>Получите комплект аксессуаров в подарок</li>
          <li>Экран теплозащитный</li>
          <li>Уголь древесный 9 кг</li>
          <li>Перчатка BBQ</li>
          <li>Брикеты для розжига угля</li>
        </ul>
        <button className="hero-button">Подробнее</button>
      </div>
    </section>
  );
}

export default HeroBanner;