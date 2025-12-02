

import React from 'react';
import './FeaturesGrid.css';
import localFeatureImg from '../assets/6336e7769f079d0fb53bcea4682092f5 1.png';
import localFeatureImg1 from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (1).png';
import localFeatureImg2 from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (2).png';
import localFeatureImg3 from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (3).png';
import localFeatureImg4 from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (4).png';
import localFeatureImg5 from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (5).png';


const features = [
  {
    title: 'Сферический котел',
    text: 'Сферический котел с уникальной технологией покрытия специальной эмалью в два слоя',
    img: localFeatureImg
  },
  {
    title: 'Термостойкие материалы',
    text: 'Вся конструкция, включая мелкие детали, произведена из высокопрочного термостойкого сырья',
    img: localFeatureImg1
  },
  {
    title: 'Специальная эмаль',
    text: 'Специальная эмаль имеет способность расширяться при нагреве, а не трескаться',
    img: localFeatureImg2
  },
  {
    title: 'Достойное качество',
    text: 'Профессиональные уличные барбекю для дачи и аксессуары от компании Weber – это многофункциональность и качество, достойное королей',
    img: localFeatureImg3
  },
  {
    title: 'Технологичность',
    text: 'Аксессуары из высококачественной стали с деревянными ручками – образец стиля и эталон технологического совершенства.',
    img: localFeatureImg4
  },
  {
    title: 'Актуальные цены',
    text: 'Цены на продукцию Вебер в интернет-магазине «КТОГРИЛЬ» согласованы с производителем и установлены с учетом минимальных расценок.',
    img: localFeatureImg5
  }
];

function FeaturesGrid() {
  return (
    <section className="features-section">
      <div className="section-header">
        <h2>ВСЕ ПРОДУМАНО ДО МЕЛОЧЕЙ</h2>
        <p>Американский гриль Вебер обладает следующими отличительными особенностями:</p>
      </div>

      <div className="features-grid">
        {features.map((feature) => (
          <div className="feature-card" key={feature.title}>
            <img src={feature.img} alt={feature.title} className="feature-image" />
            <div className="feature-text">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesGrid;