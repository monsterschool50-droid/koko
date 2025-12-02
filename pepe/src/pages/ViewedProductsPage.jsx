

import React from 'react';
import { Link } from 'react-router-dom';
import './FavoritesPage.css'; 
import ProductCard from '../components/ProductCard';
import { useViewed } from '../context/ViewedContext'; 

function ViewedProductsPage() {

  const { viewedItems } = useViewed();

  return (
    <div className="favorites-page">
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>Просмотренные товары</span>
      </nav>

      <div className="favorites-header">
        <h2>Просмотренные товары ({viewedItems.length})</h2>
        <div className="header-actions">
          <button className="action-btn email-btn">Отправить избранные товары на почту</button>
          <button className="action-btn share-btn">Поделиться</button>
        </div>
      </div>

      <div className="tabs-menu">
        <Link to="/cart">Корзина</Link>
        <Link to="/favorites">Избранное</Link>
        <Link to="/preorder">Предзаказ</Link>
        <Link to="/compare">Список сравнения</Link>
        <Link to="/viewed" className="active">Просмотренные товары</Link>
      </div>
      
      <p>Вы можете отправить эти товары себе или <a href="#">поделиться</a> с близкими</p>

    
      {viewedItems.length === 0 ? (
        <div className="empty-favorites" style={{textAlign: 'center', padding: '50px'}}>
          <p style={{fontSize: '18px', color: '#777'}}>Вы еще не просматривали товары.</p>
          <Link to="/" style={{color: '#e60028', fontWeight: 'bold'}}>Перейти в каталог</Link>
        </div>
      ) : (
      
        <div className="favorites-grid">
          {viewedItems.map((product) => (
            <ProductCard 
              product={product} 
              key={product.id} 
              isViewedPage={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewedProductsPage;