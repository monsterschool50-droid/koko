

import React from 'react';
import { Link } from 'react-router-dom';
import Modal from './Modal';
import './CartNotificationModal.css'; 

function NotificationModal({ isOpen, onClose, product, message, type }) {
  if (!product) return null;

  let actionLink = '/cart';
  let actionText = 'Корзинага өтүү';

  if (type === 'compare') {
    actionLink = '/compare';
    actionText = 'Салыштырууга өтүү';
  } else if (type === 'favorite') {
    actionLink = '/favorites';
    actionText = 'Тандалмаларга өтүү';
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="cart-notification">
        <div className="notification-header">
          <span className="check-icon">✔</span>
          <h3>{message}</h3>
        </div>
        
        <div className="added-product-info">
          <img src={product.img} alt={product.name} />
          <div>
            <h4>{product.name}</h4>
            <p>{typeof product.price === 'number' ? product.price.toLocaleString('ru-RU') : product.price} ₽</p>
          </div>
        </div>

        <div className="notification-actions">
          <button className="continue-btn" onClick={onClose}>
            Улантуу
          </button>
          <Link to={actionLink} className="go-to-cart-btn" onClick={onClose}>
            {actionText}
          </Link>
        </div>
      </div>
    </Modal>
  );
}

export default NotificationModal;