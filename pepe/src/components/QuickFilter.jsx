

import React from 'react';
import ProductCard from './ProductCard'; 
import './QuickFilter.css'; 

// Фильтрдин тегдери
const filterTags = [
  'Хит продаж', 'Отдыхать небольшой компанией', 'Иногда выбираться на природу', 'Коптить',
  'Жарить возле твоего дома', 'Возить гриль всегда с собой', 'Жарить на газу', 
  'Жарить много и часто', 'Жарить на электричестве', 'Жарить на углях'
];


import qfImg1 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (1).png';
import qfImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (4).png';
import qfImg3 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (10).png';
import qfImg4 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (12).png';
import qfImg5 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (13).png';
import qfImg6 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (9).png';
import qfImg7 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (7).png';
import qfImg8 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (5).png';


const filteredProductsData = [
  { id: 'prod-1', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 300', img: qfImg1, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-2', name: 'Weber Master-Touch GBS Premium E-5770', price: '402 300', img: qfImg2, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-3', name: 'Weber Master-Touch GBS Premium E-5770', price: '42 300', img: qfImg3, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-4', name: 'Weber Master-Touch GBS Premium E-5770', price: '42 300', img: qfImg4, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-5', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 300', img: qfImg5, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-6', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 230', img: qfImg6, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-7', name: 'Weber Master-Touch GBS Premium E-5770', price: '2 300', img: qfImg7, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'prod-8', name: 'Weber Master-Touch GBS Premium E-5770', price: '2 300', img: qfImg8, type: 'Электрический', tags: ['Хит', 'Акция'] },
];

function QuickFilter() {
  return (
    <section className="quick-filter-section">
      <h3>Быстрый подбор гриля по применению</h3>
      <p>Выберите необходимые для вас критерии</p>
      
      <div className="filter-tags-container">
        {filterTags.map((tag) => (
          <button key={tag} className="filter-tag">
            {tag}
          </button>
        ))}
        <a href="#" className="show-all-tags">Показать больше тегов</a>
      </div>
      
      <div className="products-grid">
        {filteredProductsData.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
      
      <button className="show-all-products-btn">Показать все</button>
    </section>
  );
}

export default QuickFilter;