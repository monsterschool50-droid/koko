

import React, { useState } from 'react';
import Modal from './Modal';
import ProductCard from './ProductCard';
import './QuickFilterModal.css';


import prodImg_a from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (13).png';
import prodImg_b from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (3).png';
import prodImg_c from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (4).png';
import prodImg_d from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (5).png';
import prodImg_e from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (6).png';
import prodImg_f from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (7).png';
import prodImg_g from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (8).png';
import prodImg_h from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (13).png';
import prodImg_i from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (1).png';


const filterTagsStep1 = [
  'Угольные грили', 'Встраиваемые', 'Хромированная сталь', 
  'Чугунные решетки'
];
const productsStep1 = [
  { id: 'prod-1', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 230', img: prodImg_a, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-2', name: 'Weber Master-Touch GBS Premium E-5770', price: '40 200', img: prodImg_b, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-3', name: 'Weber Master-Touch GBS Premium E-5770', price: '13 300', img: prodImg_c, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-4', name: 'Weber Master-Touch GBS Premium E-5770', price: '23 300', img: prodImg_d, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-5', name: 'Weber Master-Touch GBS Premium E-5770', price: '11 300', img: prodImg_e, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-6', name: 'Weber Master-Touch GBS Premium E-5770', price: '21 300', img: prodImg_f, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-7', name: 'Weber Master-Touch GBS Premium E-5770', price: '15 300', img: prodImg_g, type: 'Электрический', tags: ['Sale', 'New'] },
  { id: 'prod-8', name: 'Weber Master-Touch GBS Premium E-5770', price: '20 300', img: prodImg_h, type: 'Электрический', tags: ['Sale', 'New'] }
];


const filterTagsStep2 = [
  'Хит продаж', 'Отдыхать небольшой компанией', 'Иногда выбираться на природу', 'Коптить',
  'Жарить возле твоего дома', 'Возить гриль всегда с собой', 'Жарить на газу', 
  'Жарить много и часто', 'Жарить на электричестве', 'Жарить на углях'
];
const extraFilterTagsStep2 = [
  'Хит продаж', 'Отдыхать небольшой компанией', 'Иногда выбираться на природу', 'Коптить',
  'Жарить возле твоего дома', 'Возить гриль всегда с собой', 'Жарить на газу', 
  'Жарить много и часто', 'Жарить на электричестве', 'Жарить на углях'
];
const productsStep2 = [
  { id: 'qf-1', name: 'Weber Master-Touch GBS Premium E-5770', price: '402 300', img: prodImg_b, type: 'Электрический', tags: ['Хит', 'Акция'] },
  { id: 'qf-2', name: 'Weber Master-Touch GBS Premium E-5770', price: '402 300', img: prodImg_i, type: 'Электрический', tags: ['Хит', 'Акция'] },

];

function QuickFilterModal({ isOpen, onClose }) {
  const [isRefined, setIsRefined] = useState(false);
  const [showAllTags, setShowAllTags] = useState(false);

  const handleClose = () => {
    setIsRefined(false);
    setShowAllTags(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="quick-filter-modal">
        
        {!isRefined ? (
          
          
          <>
            <h3>Быстрый подбор гриля</h3>
            <div className="modal-filter-tags">
              <div className="tags-wrapper">
                {filterTagsStep1.map((tag) => (
                  <button key={tag} className="filter-tag">
                    {tag}
                  </button>
                ))}
              </div>
              <button 
                className="refine-search-btn" 
                onClick={() => setIsRefined(true)}
              >
                Уточнить поиск
              </button>
            </div>
            
            <div className="modal-products-grid">
              {productsStep1.map((product) => (
                <ProductCard product={product} key={product.id} />
              ))}
            </div>
          </>
          
        ) : (
          
         
          <>
            <h3>Быстрый подбор гриля по применению</h3>
            <p>Выберите необходимые для вас критерии</p>

            <div className="modal-filter-tags step2">
              <div className="tags-wrapper">
                {filterTagsStep2.map((tag, index) => (
                  <button key={`${tag}-${index}`} className="filter-tag">
                    {tag}
                  </button>
                ))}
                {showAllTags && (
                  extraFilterTagsStep2.map((tag, index) => (
                    <button key={`extra-${tag}-${index}`} className="filter-tag">
                      {tag}
                    </button>
                  ))
                )}
              </div>
              {!showAllTags && (
                <button 
                  className="show-all-tags-btn" 
                  onClick={() => setShowAllTags(true)}
                >
                  Показать больше тегов
                </button>
              )}
            </div>

            <div className="modal-products-grid">
              {productsStep2.map((product) => (
                <ProductCard product={product} key={product.id} />
              ))}
            </div>
          </>
        
        )}

       
        <button className="show-all-products-btn">Показать все</button>
        
      </div>
    </Modal>
  );
}

export default QuickFilterModal;