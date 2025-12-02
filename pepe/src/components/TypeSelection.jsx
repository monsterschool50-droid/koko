

import React from 'react';
import { Link } from 'react-router-dom';
import './TypeSelection.css';


import gazebo0 from '../assets/gazebo-1999488_640 1.png';
import gazebo1 from '../assets/gazebo-1999488_640 1 (1).png';
import gazebo2 from '../assets/gazebo-1999488_640 1 (2).png';
import gazebo3 from '../assets/gazebo-1999488_640 1 (3).png';
import gazebo4 from '../assets/gazebo-1999488_640 1 (4).png';
import gazebo5 from '../assets/gazebo-1999488_640 1 (5).png';
import gazebo6 from '../assets/gazebo-1999488_640 1 (6).png';
import gazebo7 from '../assets/gazebo-1999488_640 1 (7).png';
import gazebo8 from '../assets/gazebo-1999488_640 1 (8).png';
import gazebo9 from '../assets/gazebo-1999488_640 1 (9).png';


const typesData = [
  { name: 'Для беседки', slug: 'dlya-besedki', img: gazebo0 },
  { name: 'Складные', slug: 'skladnie', img: gazebo1 },
  { name: 'Стационарные', slug: 'stacionarnie', img: gazebo2 },
  { name: 'Мини-грили', slug: 'mini-grili', img: gazebo3 },
  { name: 'Коптильни', slug: 'koptilni', img: gazebo4 },
  { name: 'Настольные', slug: 'nastolnie', img: gazebo5 },
  { name: 'Переносные', slug: 'perenosnie', img: gazebo6 },
  { name: 'Уличные', slug: 'ulichnie', img: gazebo7 },
  { name: 'Для дома', slug: 'dlya-doma', img: gazebo8 },
  { name: 'Шашлычницы', slug: 'shashlichnici', img: gazebo9 }
];

function TypeSelection() {
  return (
    <section className="type-selection-section">
      <h2>Быстрый подбор гриля по типу</h2>
      <div className="type-grid">
        {typesData.map((type) => (
          <Link to={`/category/${type.slug}`} className="type-card" key={type.slug}>
            <img src={type.img} alt={type.name} className="type-image" />
            <span className="type-name">{type.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default TypeSelection;