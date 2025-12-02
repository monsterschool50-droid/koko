import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetailPage.css';
import placeholderImg from '../assets/react.svg';
import prodImgMock from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (13).png';
import { useCart } from '../context/CartContext';

function ProductDetailPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const mockProduct = {
    id: productId,
    name: 'Угольный гриль WEBER MASTER-TOUCH GBS PREMIUM E-5770',
    price: 40300,
    img: prodImgMock,
    description: 'Легендарный угольный гриль Weber Master-Touch GBS Premium E-5770 — это гриль «все в одном»...',
    specs: [
      { label: 'Бренд', value: 'Weber' },
      { label: 'Страна', value: 'США' },
      { label: 'Материал', value: 'Сталь, покрытая фарфоровой эмалью' },
    ]
  };

  const product = mockProduct;

  return (
    <div className="product-detail-page">
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>{product.name}</span>
      </nav>

      <div className="detail-container">
        {/* Сол жак: Сүрөт */}
        <div className="detail-image">
          <img
            src={product.img || placeholderImg}
            alt={product.name}
            onError={(e) => { e.currentTarget.src = placeholderImg; }}
          />
        </div>

      
        <div className="detail-info">
          <h1>{product.name}</h1>
          <div className="detail-rating">★★★★★ (2 отзыва)</div>
          
          <div className="detail-price-block">
            <div className="detail-price">{product.price.toLocaleString('ru-RU')} ₽</div>
            <div className="detail-stock">В наличии</div>
          </div>

          <div className="detail-actions">
            <button 
              className="add-to-cart-btn large"
              onClick={() => addToCart(product)}
            >
              В КОРЗИНУ
            </button>
            <button className="buy-one-click large">Купить в 1 клик</button>
          </div>

          <div className="detail-description">
            <h3>Описание</h3>
            <p>{product.description}</p>
          </div>

          <div className="detail-specs">
            <h3>Характеристики</h3>
            <ul>
              {product.specs.map((spec, index) => (
                <li key={index}>
                  <span>{spec.label}:</span> <strong>{spec.value}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;