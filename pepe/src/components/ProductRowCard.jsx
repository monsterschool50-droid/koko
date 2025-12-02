import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './ProductRowCard.css';
import Modal from './Modal';
import { useViewed } from '../context/ViewedContext';
import placeholderImg from '../assets/react.svg';

function ProductRowCard({ product }) {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isInstallmentModalOpen, setIsInstallmentModalOpen] = useState(false);


  const { addToViewed } = useViewed();

  return (
    <>
      <div className="product-row-card">


        <div className="product-row-image">
          <div className="product-row-tags">
            {product.tags && product.tags.map(tag => (
              <span key={tag} className={`product-tag ${tag.toLowerCase()}`}>{tag}</span>
            ))}
          </div>


          <Link
            to={`/product/${product.id}`}
            onClick={() => addToViewed(product)}
          >
            {
              (() => {
                let imgSrc = product.img;
                if (!imgSrc) imgSrc = placeholderImg;
                return (
                  <img
                    src={imgSrc}
                    alt={product.name}
                    onError={(e) => { e.currentTarget.src = placeholderImg; }}
                  />
                );
              })()
            }
          </Link>

          <div className="image-toggles">
            <button className="active">Фото</button>
            <button onClick={() => setIsVideoModalOpen(true)}>Видео</button>
          </div>
        </div>


        <div className="product-row-info">
          <Link
            to={`/product/${product.id}`}
            className="product-row-title"
            onClick={() => addToViewed(product)}
          >
            {product.name}
          </Link>

          <div className="product-row-rating">
            <span>★★★★★</span> (2 отзыва)
          </div>

          {product.quickSpecs && (
            <div className="product-row-quick-specs">
              <span>{product.quickSpecs.join(' · ')}</span>
            </div>
          )}

          <div className="specs-table">
            {product.specs && product.specs.map(spec => (
              <div className="spec-row" key={spec.label}>
                <span className="spec-label">{spec.label}</span>
                <span className="spec-value">{spec.value}</span>
              </div>
            ))}
          </div>

          <Link
            to={`/product/${product.id}`}
            className="specs-more-link"
            onClick={() => addToViewed(product)}
          >
            Подробное описание
          </Link>
        </div>


        <div className="product-row-actions">
          <div className="price-block">
            <span className="current-price">{product.price} ₽</span>
            {product.oldPrice && <span className="old-price">{product.oldPrice} ₽</span>}
          </div>
          <div className="action-icons">
            <button title="Добавить в избранное">♡</button>
            <button title="Добавить к сравнению">📊</button>
            <button title="Поделиться">🔗</button>
          </div>

          <div className="buy-buttons">
            <button className="btn-buy-main">В КОРЗИНУ</button>
            <button className="btn-buy-secondary">Купить в 1 клик</button>
            <button
              className="btn-buy-secondary"
              onClick={() => setIsInstallmentModalOpen(true)}
            >
              Купить в рассрочку
            </button>
          </div>

          <div className="delivery-info">
            <span>Бесплатная доставка</span>
            <span>Бесплатная сборка</span>
          </div>
        </div>
      </div>



      {/* 1. Видео модалка */}
      <Modal isOpen={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)}>
        <div className="video-modal-content">
          <h2>Видео обзор: {product.name}</h2>
          <iframe
            width="100%"
            height="500"
            src="https://www.youtube.com/embed/L1380-G3e9o"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen>
          </iframe>
        </div>
      </Modal>


      <Modal isOpen={isInstallmentModalOpen} onClose={() => setIsInstallmentModalOpen(false)}>
        <div className="installment-modal-content">
          <h2>Купить в рассрочку</h2>
          <p>Бул жерде "Купить в рассрочку" боюнча маалымат болот.</p>
        </div>
      </Modal>
    </>
  );
}

export default ProductRowCard;