import React from 'react';
import { Link } from 'react-router-dom';
import '../pages/CartPage.css';
import { useCart } from '../context/CartContext';

function CartItem({ product }) {
  const { removeFromCart, updateQuantity } = useCart(); 

  
  const rawPrice = typeof product.price === 'string' 
      ? parseFloat(product.price.replace(/\s/g, '')) 
      : product.price;
  
  const totalPrice = rawPrice * product.quantity;

  return (
    <div className="cart-item">
      <Link to={`/product/${product.id}`} className="cart-item-image">
        <img src={product.img} alt={product.name} />
      </Link>
      
      <div className="cart-item-details">
        <Link to={`/product/${product.id}`}>{product.name}</Link>
      </div>
      
      <div className="cart-item-price">
        <span>{rawPrice.toLocaleString('ru-RU')} ₽</span>
      </div>
      
      <div className="cart-item-quantity">
        <button onClick={() => updateQuantity(product.id, -1)}>-</button>
        <input type="text" value={product.quantity} readOnly />
        <button onClick={() => updateQuantity(product.id, 1)}>+</button>
      </div>
      
      <div className="cart-item-total">
        <span>{totalPrice.toLocaleString('ru-RU')} ₽</span>
      </div>
      
      <div className="cart-item-remove">
        <button title="Удалить" onClick={() => removeFromCart(product.id)}>&times;</button>
      </div>
    </div>
  );
}

export default CartItem;