
import React from 'react';
import { Link } from 'react-router-dom';
import './FavoritesPage.css'; 
import ProductCard from '../components/ProductCard';


import preImg1 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (3).png';
import preImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (11).png';
import preImg3 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (5).png';
import preImg4 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (8).png';


const preorderProducts = [
  { 
    id: 'pre-1', 
    name: 'Weber Master-Touch GBS Premium E-5770', 
    price: '40 300', 
    img: preImg1,
    type: 'Электрический', 
    tags: ['Хит', 'Акция'],
    arrivalDate: '28.12.20' 
  },
  { 
    id: 'pre-2', 
    name: 'Weber Master-Touch GBS Premium E-5770', 
    price: '40 200', 
    img: preImg2,
    type: 'Электрический', 
    tags: ['Хит', 'Акция'],
    arrivalDate: '28.12.20'
  },
  { 
    id: 'pre-3', 
    name: 'Weber Master-Touch GBS Premium E-5770', 
    price: '4 300', 
    img: preImg3,
    type: 'Электрический', 
    tags: ['Хит', 'Акция'],
    arrivalDate: '28.12.20'
  },
  { 
    id: 'pre-4', 
    name: 'Weber Master-Touch GBS Premium E-5770', 
    price: '12 300', 
    img: preImg4,
    type: 'Электрический', 
    tags: ['Хит', 'Акция'],
    arrivalDate: '28.12.20'
  },
];

function PreorderPage() {
  return (
    <div className="favorites-page"> 
      
     
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>Предзаказ</span>
      </nav>

    
      <div className="favorites-header">
        <h2>Предзаказ</h2>
        <div className="header-actions">
          <button className="action-btn email-btn">Отправить избранные товары на почту</button>
          <button className="action-btn share-btn">Поделиться</button>
        </div>
      </div>

    
      <div className="tabs-menu">
        <Link to="/cart">Корзина</Link>
        <Link to="/favorites">Избранное</Link>
        <Link to="/preorder" className="active">Предзаказ</Link>
        <Link to="/compare">Список сравнения</Link>
        <Link to="/viewed">Просмотренные товары</Link>
      </div>
      
      <p>Вы можете отправить эти товары себе или <a href="#">поделиться</a> с близкими</p>

    
      <div className="favorites-grid">
        {preorderProducts.map((product) => (
        
          <ProductCard 
            product={product} 
            key={product.id} 
            isPreorderPage={true} 
          />
        ))}
      </div>
    </div>
  );
}

export default PreorderPage;