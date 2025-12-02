import React from 'react';
import { Link } from 'react-router-dom';
import './CategorySection.css';


function CategorySection({ title, categories, columns = 3 }) {


  const gridStyle = {
    gridTemplateColumns: `repeat(${columns}, 1fr)`
  };

  return (
    <section className="category-section">
      <h2>{title}</h2>
      <div className="category-grid" style={gridStyle}>

        {categories.map((category) => (

          <Link
            to={`/category/${category.slug}`}
            className="category-card"
            key={category.name}
          >

            {category.tag && (
              <span className={`tag ${category.tag === 'Хит продаж' ? 'hit' : 'new'}`}>
                {category.tag}
              </span>
            )}

            <img src={category.img} alt={category.name} className="category-image" />
            <span className="category-name">{category.name}</span>
          </Link>
        ))}

      </div>
    </section>
  );
}

export default CategorySection;