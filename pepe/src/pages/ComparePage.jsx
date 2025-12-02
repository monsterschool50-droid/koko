

import React from 'react';
import { Link } from 'react-router-dom';
import './ComparePage.css'; // CSS кийинки кадамда
import { useComparison } from '../context/ComparisonContext';
import { useCart } from '../context/CartContext';

function ComparePage() {
  const { compareItems, toggleComparison } = useComparison();
  const { addToCart } = useCart();

  if (compareItems.length === 0) {
    return (
      <div className="compare-page-empty">
        <nav className="breadcrumbs"><Link to="/">Главная</Link> / <span>Сравнение</span></nav>
        <div className="empty-message">
          <h2>Список сравнения пуст</h2>
          <p>Добавьте товары, нажимая на кнопку 📊 в каталоге.</p>
          <Link to="/" className="go-home-btn">Перейти в каталог</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="compare-page">
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>Список сравнения</span>
      </nav>

      <div className="favorites-header">
        <h2>Сравнение товаров ({compareItems.length})</h2>
      </div>

      <div className="tabs-menu">
        <Link to="/cart">Корзина</Link>
        <Link to="/favorites">Избранное</Link>
        <Link to="/preorder">Предзаказ</Link>
        <Link to="/compare" className="active">Список сравнения</Link>
        <Link to="/viewed">Просмотренные товары</Link>
      </div>

  
      <div className="compare-table-wrapper">
        <table className="compare-table">
          <tbody>
         
            <tr>
              <td className="first-col">Товар</td>
              {compareItems.map(item => (
                <td key={item.id} className="product-col">
                  <div className="compare-remove" onClick={() => toggleComparison(item)}>&times;</div>
                  <img src={item.img} alt={item.name} />
                  <Link to={`/product/${item.id}`} className="compare-title">{item.name}</Link>
                </td>
              ))}
            </tr>
            
    
            <tr>
              <td className="first-col">Цена</td>
              {compareItems.map(item => (
                <td key={item.id}>
                  <div className="compare-price">
                     {typeof item.price === 'number' ? item.price.toLocaleString('ru-RU') : item.price} ₽
                  </div>
                  <button className="compare-buy-btn" onClick={() => addToCart(item)}>
                    В корзину
                  </button>
                </td>
              ))}
            </tr>

         
            <tr>
              <td className="first-col">Тип</td>
              {compareItems.map(item => (
                <td key={item.id}>{item.type || '-'}</td>
              ))}
            </tr>
            <tr>
              <td className="first-col">Бренд</td>
              {compareItems.map(item => (
                <td key={item.id}>{item.brand || 'Weber'}</td> 
              ))}
            </tr>
             <tr>
              <td className="first-col">Топливо</td>
              {compareItems.map(item => (
                <td key={item.id}>{item.type === 'Электрический' ? 'Электричество' : 'Уголь/Газ'}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComparePage;