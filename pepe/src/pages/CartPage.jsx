

import React from 'react';
import { Link } from 'react-router-dom'; 
import './CartPage.css';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

function CartPage() {
 
  const { cartItems, cartTotal } = useCart();

  return (
    <div className="cart-page-container">
      {/* 1. Навигация (Хлебные крошки) */}
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>Корзина</span>
      </nav>

   
      <div className="favorites-header">
        <h2>Корзина</h2>
      </div>

    
      <div className="tabs-menu">
        <Link to="/cart" className="active">Корзина</Link>
        <Link to="/favorites">Избранное</Link>
        <Link to="/preorder">Предзаказ</Link>
        <Link to="/compare">Список сравнения</Link>
        <Link to="/viewed">Просмотренные товары</Link>
      </div>

    
      {cartItems.length === 0 ? (
        // БОШ КЕЗДЕ
        <div className="empty-cart" style={{textAlign: 'center', padding: '50px'}}>
          <p style={{fontSize: '18px', color: '#777', marginBottom: '20px'}}>
            Сиздин корзинаңыз бош.
          </p>
          <Link 
            to="/" 
            className="checkout-btn" 
            style={{
              display:'inline-block', 
              width:'auto', 
              textDecoration: 'none', 
              textAlign: 'center',
              lineHeight: '20px'
            }}
          >
            Товар тандоо
          </Link>
        </div>
      ) : (
      
        <div className="cart-layout">
          
       
          <div className="cart-items-list">
            <div className="cart-header">
              <span>Товар</span>
              <span>Цена</span>
              <span className="center">Количество</span>
              <span className="right">Сумма</span>
            </div>
            
        
            {cartItems.map(product => (
              <CartItem product={product} key={product.id} />
            ))}
          </div>
          
        
          <div className="order-summary">
            <h3>Ваш заказ</h3>
            
            <div className="summary-row">
              <span>Товары ({cartItems.length})</span>
              <span>{cartTotal.toLocaleString('ru-RU')} ₽</span>
            </div>
            
            <div className="summary-row">
              <span>Скидка</span>
              <span className="discount">0 ₽</span>
            </div>
            
            <div className="summary-total">
              <span>Итого</span>
              <span>{cartTotal.toLocaleString('ru-RU')} ₽</span>
            </div>
            
          
            <Link 
              to="/checkout" 
              className="checkout-btn" 
              style={{
                display: 'block', 
                textAlign: 'center', 
                textDecoration: 'none',
                marginTop: '20px'
              }}
            >
              Оформить заказ
            </Link>
          

            <button className="one-click-btn">Купить в 1 клик</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;