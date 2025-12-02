

import React from 'react';
import ProductCard from './ProductCard'; 
import './WeberProducts.css'; 

import wpImgA from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (8).png';
import wpImgB from '../assets/4dc38404733452c08d844ceed7dd6962 1.png';


const weberProductsData = [
  {
    id: 'weber-5770-gbs-1',
    name: 'Weber Master-Touch GBS Premium E-5770',
    price: '40 300',
    oldPrice: '403 300',
    img: wpImgA, 
    type: 'Электрический',
    tags: ['Хит', 'Акция']
  },
  {
    id: 'weber-5770-gbs-2',
    name: 'Weber Master-Touch GBS Premium E-5770',
    price: '40 300',
    oldPrice: '403 300',
    img: wpImgA,
    type: 'Электрический',
    tags: ['Хит', 'Акция']
  },
  {
    id: 'weber-5770-gbs-3',
    name: 'Weber Master-Touch GBS Premium E-5770',
    price: '4 300',
    oldPrice: '403 300',
    img: wpImgB,
    type: 'Электрический',
    tags: ['Хит', 'Акция']
  },
  {
    id: 'weber-5770-gbs-4',
    name: 'Weber Master-Touch GBS Premium E-5770',
    price: '40 300',
    oldPrice: '403 300',
    img: wpImgB,
    type: 'Электрический',
    tags: ['Хит', 'Акция']
  },
];

function WeberProducts() {
  return (
    <section className="weber-products-section">
      <div className="section-header">
        <h2>Топ товаров WEBER</h2>
        <a href="#" className="show-all-link">Показать все</a>
      </div>
      
    
      <div className="products-slider">
        {weberProductsData.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </section>
  );
}

export default WeberProducts;