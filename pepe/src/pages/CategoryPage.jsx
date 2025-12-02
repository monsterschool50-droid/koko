

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './CategoryPage.css';
import Sidebar from '../components/Sidebar';
import ProductRowCard from '../components/ProductRowCard';

import coalImg1 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (6).png';
import coalImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (4).png';
import gasImg1 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (7).png';
import gasImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (3).png';
import ceramicImg from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (9).png';
import electroImg from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (8).png';
import accImg1 from '../assets/6336e7769f079d0fb53bcea4682092f5 1 (4).png';


const categoryTitles = {
  ugolnie: 'Угольные грили',
  gazovie: 'Газовые грили',
  keramicheskie: 'Керамические грили',
  modulnie: 'Модульные гриль-кухни',
  electricheskie: 'Электрические грили',
  ulichnoe: 'Уличное оборудование',
  aksessuary: 'Аксессуары',
  sale: 'Распродажа (SALE)'
};


const allProductsDB = [

  {
    id: 'coal-1',
    category: 'ugolnie',
    name: 'Угольный гриль WEBER MASTER-TOUCH GBS E-5770',
    img: coalImg1,
    tags: ['Хит'],
    quickSpecs: ['угольный', '57 см', 'черный'],
    price: '42 900',
    specs: [
      { label: 'Бренд', value: 'Weber' },
      { label: 'Топливо', value: 'Уголь' }
    ]
  },
  {
    id: 'coal-2',
    category: 'ugolnie',
    name: 'Угольный гриль Napoleon NK22K-LEG-2',
    img: coalImg2,
    tags: ['New'],
    quickSpecs: ['угольный', '57 см', 'на ножках'],
    price: '29 900',
    specs: [
      { label: 'Бренд', value: 'Napoleon' },
      { label: 'Топливо', value: 'Уголь' }
    ]
  },


  {
    id: 'gas-1',
    category: 'gazovie',
    name: 'Газовый гриль Weber Spirit E-325 GBS',
    img: gasImg1,
    tags: ['Хит', 'Акция'],
    quickSpecs: ['газовый', '3 горелки', 'чугунная решетка'],
    price: '89 900',
    oldPrice: '95 000',
    specs: [
      { label: 'Бренд', value: 'Weber' },
      { label: 'Топливо', value: 'Газ' }
    ]
  },
  {
    id: 'gas-2',
    category: 'gazovie',
    name: 'Газовый гриль Napoleon Rogue 425',
    img: gasImg2,
    tags: ['Top'],
    quickSpecs: ['газовый', 'черный', 'боковая конфорка'],
    price: '115 000',
    specs: [
      { label: 'Бренд', value: 'Napoleon' },
      { label: 'Топливо', value: 'Газ' }
    ]
  },


  {
    id: 'ceramic-1',
    category: 'keramicheskie',
    name: 'Керамический гриль Big Green Egg Large',
    img: ceramicImg,
    tags: ['Premium'],
    quickSpecs: ['керамика', 'зеленый', 'L'],
    price: '180 000',
    specs: [
      { label: 'Бренд', value: 'Big Green Egg' },
      { label: 'Материал', value: 'Керамика' }
    ]
  },


  {
    id: 'electro-1',
    category: 'electricheskie',
    name: 'Электрический гриль Weber Pulse 2000',
    img: electroImg,
    tags: ['New'],
    quickSpecs: ['электрический', '2 зоны', 'умный гриль'],
    price: '79 900',
    specs: [
      { label: 'Бренд', value: 'Weber' },
      { label: 'Питание', value: '220В' }
    ]
  },


  {
    id: 'acc-1',
    category: 'aksessuary',
    name: 'Набор инструментов Weber (3 предмета)',
    img: accImg1,
    tags: [],
    quickSpecs: ['сталь', 'щипцы', 'лопатка'],
    price: '5 900',
    specs: [
      { label: 'Бренд', value: 'Weber' },
      { label: 'Тип', value: 'Инструменты' }
    ]
  }
];

function CategoryPage() {

  const { slug } = useParams();


  const pageTitle = categoryTitles[slug] || 'Каталог';


  const filteredProducts = allProductsDB.filter(product => product.category === slug);

  return (
    <div className="category-page">
      {/* Навигация */}
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <span>{pageTitle}</span>
      </nav>

      <div className="category-layout">


        <Sidebar />


        <div className="main-content">

          <h1>{pageTitle}</h1>


          {filteredProducts.length > 0 ? (
            <div className="product-list-container">
              {filteredProducts.map(product => (
                <ProductRowCard product={product} key={product.id} />
              ))}
            </div>
          ) : (

            <div className="no-products">
              <p>В этой категории пока нет товаров.</p>
              <Link to="/" style={{ color: '#e60028' }}>Вернуться на главную</Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default CategoryPage;