

import React from 'react';
import './SearchModal.css';
import ProductCard from './ProductCard';

function SearchModal({ isOpen, onClose, results, query }) {
  if (!isOpen) return null;

  return (
    <div className="search-modal-overlay" onClick={onClose}>
      {/* stopPropagation терезени жаппай, ичин басканда иштеши үчүн */}
      <div className="search-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>
        
        <h2>Поиск по запросу: "{query}"</h2>
        
        {results.length > 0 ? (
          <div className="search-results-grid">
            {results.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>К сожалению, по вашему запросу ничего не найдено.</p>
            <span>Попробуйте изменить запрос (например: "Weber", "Гриль")</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchModal;