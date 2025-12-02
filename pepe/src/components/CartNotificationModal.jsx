

import React from 'react';
import { Link } from 'react-router-dom';
import Modal from './Modal'; 
import './CartNotificationModal.css';

function CartNotificationModal({ isOpen, onClose, product }) {
  if (!product) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="cart-notification">
        <div className="notification-header">
          <span className="check-icon">✔</span>
          <h3>Товар корзинага кошулду!</h3>
        </div>
        
        <div className="added-product-info">
          <img src={product.img} alt={product.name} />
          <div>
            <h4>{product.name}</h4>
            <p>{product.price.toLocaleString('ru-RU')} ₽</p>
          </div>
        </div>

        <div className="notification-actions">
          <button className="continue-btn" onClick={onClose}>
            Сатып алууну улантуу
          </button>
          <Link to="/cart" className="go-to-cart-btn" onClick={onClose}>
            Корзинага өтүү
          </Link>
        </div>
      </div>
    </Modal>
  );
}

export default CartNotificationModal;