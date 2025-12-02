import React from 'react';
import { Link } from 'react-router-dom';
import './FavoritesPage.css';
import ProductCard from '../components/ProductCard';
import { useFavorites } from '../context/FavoritesContext';
import ShareButton from '../components/ShareButton'; 

function FavoritesPage() {
 
  const { favorites } = useFavorites();

  return (
    <div className="favorites-page">
      {/* Навигация */}
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>Избранное</span>
      </nav>

      {/* Башкы аталыш жана баскычтар */}
      <div className="favorites-header">
        <h2>Избранное ({favorites.length})</h2>
        
        <div className="header-actions">
          <button className="action-btn email-btn">Отправить избранные товары на почту</button>
          
       
          <ShareButton />
          
        </div>
      </div>

    
      <div className="tabs-menu">
        <Link to="/cart">Корзина</Link>
        <Link to="/favorites" className="active">Избранное</Link>
        <Link to="/preorder">Предзаказ</Link>
        <Link to="/compare">Список сравнения</Link>
        <Link to="/viewed">Просмотренные товары</Link>
      </div>
      
   
      {favorites.length === 0 ? (
        <div className="empty-favorites" style={{textAlign: 'center', padding: '50px'}}>
          <p style={{fontSize: '18px', color: '#777'}}>Сиздин "Избранное" тизмеңиз бош.</p>
          <p>Каталогдон товардын жанындагы ♡ баскычын басып, кошсоңуз болот.</p>
          <Link to="/" style={{color: '#e60028', fontWeight: 'bold'}}>Каталогго өтүү</Link>
        </div>
      ) : (
      
        <div className="favorites-grid">
          {favorites.map((product) => (
            <ProductCard 
              product={product} 
              key={product.id} 
              isFavoritePage={true} 
            />
          ))}
        </div>
      )}
      
    </div>
  );
}

export default FavoritesPage;