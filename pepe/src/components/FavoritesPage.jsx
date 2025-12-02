

import React from 'react';
import { Link } from 'react-router-dom';
import './FavoritesPage.css';
import ProductCard from '../components/ProductCard';


import favImg1 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (1).png';
import favImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (4).png';
import favImg3 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (10).png';
import favImg4 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (12).png';
import favImg5 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (13).png';
import favImg6 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (9).png';
import favImg7 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (7).png';
import favImg8 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (5).png';


const favoriteProducts = [
  { id: 'fav-1', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 000', img: favImg1, type: 'Электрический', tags: ['Хит', 'Акция'], isInCart: true }, // "В корзине"
  { id: 'fav-2', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 300', img: favImg2, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'fav-3', name: 'Weber Master-Touch GBS Premium E-5770', price: '4 300', img: favImg3, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'fav-4', name: 'Weber Master-Touch GBS Premium E-5770', price: '42 300', img: favImg4, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'fav-5', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 230', img: favImg5, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'fav-6', name: 'Weber Master-Touch GBS Premium E-5770', price: '402 300', img: favImg6, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'fav-7', name: 'Weber Master-Touch GBS Premium E-5770', price: '4 030', img: favImg7, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'fav-8', name: 'Weber Master-Touch GBS Premium E-5770', price: '2 300', img: favImg8, type: 'Электрический', tags: ['Хит', 'Акция'] }
];

function FavoritesPage() {
  return (
    <div className="favorites-page">

      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>Избранное</span>
      </nav>


      <div className="favorites-header">
        <h2>Избранное</h2>
        <div className="header-actions">
          <button className="action-btn email-btn">Отправить избранные товары на почту</button>
          <button className="action-btn share-btn">Поделиться</button>
        </div>
      </div>


      <div className="tabs-menu">
        <Link to="/cart">Корзина</Link>
        <Link to="/favorites" className="active">Избранное</Link>
        <Link to="/sales">Продажи</Link>
        <Link to="/compare">Список сравнения</Link>
        <Link to="/viewed">Просмотренные товары</Link>
      </div>

      <p>Вы можете отправить эти товары себе или <a href="#">поделиться</a> с близкими</p>


      <div className="favorites-grid">
        {favoriteProducts.map((product) => (

          <ProductCard
            product={product}
            key={product.id}
            isFavoritePage={true}
          />
        ))}
      </div>
    </div>
  );
}

export default FavoritesPage;