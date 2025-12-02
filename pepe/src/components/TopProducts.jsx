

import React from 'react';
import ProductCard from './ProductCard'; 
import './TopProducts.css'; 


import tpImg1 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (1).png';
import tpImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (2).png';
import tpImg3 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (4).png';


const topProductsData = [
  {
    id: 'weber-5770-1',
    name: 'Weber Master-Touch GBS Premium E-5770GBS',
    price: '4 300',
    oldPrice: '40 300',
    img: tpImg1,
    type: 'Электрический',
    tags: ['В', 'Новинка'], 
    reviewCount: 2
  },
  {
    id: 'weber-5770-2',
    name: 'Weber Master-Touch GBS Premium E-5770',
    price: '40 300',
    oldPrice: '48 300',
    img: tpImg2,
    type: 'Электрический',
    tags: ['В', 'Новинка'],
    reviewCount: 2
  },
  {
    id: 'weber-5770-3',
    name: 'Weber Master-Touch GBS Premium E-5770',
    price: '14 300',
    oldPrice: '23 300',
    img: tpImg3,
    type: 'Электрический',
    tags: ['В', 'Новинка'],
    reviewCount: 2
  },
];

function TopProducts() {
  return (
    <section className="top-products-section">
      <div className="section-header">
        <h2>Топ товаров</h2>
        <a href="#" className="show-all-link">Показать все</a>
      </div>
      
  
      <div className="products-slider">
        {topProductsData.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  );
}

export default TopProducts;