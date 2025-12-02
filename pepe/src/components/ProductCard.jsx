

import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';
import { useCart } from '../context/CartContext';
import { useComparison } from '../context/ComparisonContext';
import { useNotification } from '../context/NotificationContext';
import { useFavorites } from '../context/FavoritesContext';
import { useViewed } from '../context/ViewedContext';
import placeholderImg from '../assets/react.svg';

function ProductCard({ product, isFavoritePage, isViewedPage, isPreorderPage }) {
  const { addToCart } = useCart();
  const { toggleComparison, isInComparison } = useComparison();
  const { showNotification } = useNotification();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToViewed, removeFromViewed } = useViewed();

  const isAddedToCompare = isInComparison(product.id);
  const isAddedToFavorites = isFavorite(product.id);
  const oneClickText = product.isInCart ? 'Уже в корзине' : 'Купить в 1 клик';

  const handleCompareClick = () => {
    toggleComparison(product);
    if (!isAddedToCompare) showNotification(product, 'compare');
  };

  const handleFavoriteClick = () => {
    toggleFavorite(product);
    if (!isAddedToFavorites) showNotification(product, 'favorite');
  };

  const handleDetailClick = () => {
    addToViewed(product);
  };

  const handleRemoveFromViewed = () => {
    removeFromViewed(product.id);
  };

  return (
    <div className="product-card">
      <div className="product-card-header">
        <div className="product-tags">
          {product.tags && product.tags.map((tag) => (
            <span key={tag} className={`product-tag ${tag.toLowerCase()}`}>{tag}</span>
          ))}
        </div>

        {!isViewedPage && !isPreorderPage && (
          <div className="product-actions">
            <button 
              title={isAddedToFavorites ? "Убрать из избранного" : "Добавить в избранное"}
              onClick={handleFavoriteClick}
              style={{ color: isAddedToFavorites ? '#e60028' : '#777' }}
            >
              {isAddedToFavorites ? '❤️' : '♡'}
            </button>
            <button 
              title="Добавить к сравнению" 
              onClick={handleCompareClick}
              style={{ color: isAddedToCompare ? '#e60028' : '#777' }}
            >
              📊
            </button>
          </div>
        )}

        {isPreorderPage && (
          <div className="product-actions">
            {/* ... Preorder логикасы ... */}
          </div>
        )}
      </div>

      {isViewedPage && (
        <button 
          className="remove-from-viewed-btn" 
          onClick={handleRemoveFromViewed}
        >
          Убрать из списка
        </button>
      )}

      <Link
        to={`/product/${product.id}`}
        className="product-image-link"
        onClick={handleDetailClick}
      >
        {(() => {
          let imgSrc = product.img;
          if (!imgSrc || (typeof imgSrc === 'string' && imgSrc.startsWith('pepe/src/assets'))) {
            imgSrc = placeholderImg;
          }

          return (
            <img
              src={imgSrc}
              alt={product.name}
              className="product-image"
              onError={(e) => { e.currentTarget.src = placeholderImg; }}
            />
          );
        })()}

        <div className="product-hover-overlay">
          <Link 
            to={`/product/${product.id}`} 
            className="hover-btn details full-width"
            onClick={handleDetailClick}
          >
            Подробнее
          </Link>
        </div>
      </Link>

      <div className="product-info">
        <span className="product-type">{product.type}</span>
        <Link 
          to={`/product/${product.id}`} 
          className="product-name"
          onClick={handleDetailClick}
        >
          {product.name}
        </Link>

        {product.reviewCount && (
           <div className="product-rating"><span>★★★★★</span> ({product.reviewCount} отзыва)</div>
        )}
        <div className="product-price">
          <span className="current-price">{typeof product.price === 'number' ? product.price.toLocaleString('ru-RU') : product.price} ₽</span>
          {product.oldPrice && <span className="old-price">{product.oldPrice} ₽</span>}
        </div>
      </div>

      {isPreorderPage ? (
        <>
          <button className="cancel-preorder-btn">ОТМЕНИТЬ</button>
          <p className="arrival-date">Дата поступления {product.arrivalDate}</p>
        </>
      ) : (
        <>
          <button className="add-to-cart-btn" onClick={() => addToCart(product)}>В КОРЗИНУ</button>
          <button className="buy-one-click" disabled={product.isInCart}>{oneClickText}</button>
        </>
      )}
    </div>
  );
}

export default ProductCard;