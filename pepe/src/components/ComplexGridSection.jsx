// src/components/ComplexGridSection.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import './CategorySection.css';
import './ComplexGridSection.css';


function ComplexGridSection({ title, columns }) {
  return (
    <section className="category-section">
      <h2>{title}</h2>


      <div className="complex-grid">


        {columns.map((column, colIndex) => (
          <div className="grid-column" key={colIndex}>


            {column.items.map((item) => (


              <Link
                to={`/category/${item.slug}`}

                className={`category-card ${item.isFullHeight ? 'full-height' : ''}`}
                key={item.slug}
              >

                {item.tag && (
                  <span className={`tag ${item.tag === 'Хит продаж' ? 'hit' : 'new'}`}>
                    {item.tag}
                  </span>
                )}

                <img src={item.img} alt={item.name} className="category-image" />
                <span className="category-name">{item.name}</span>
              </Link>

            ))}
          </div>
        ))}

      </div>
    </section>
  );
}

export default ComplexGridSection;