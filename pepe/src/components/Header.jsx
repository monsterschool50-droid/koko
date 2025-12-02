import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';
import MegaMenu from './MegaMenu';
import StoresDropdown from './StoresDropdown';
import SearchModal from './SearchModal';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';


import hdrImg2 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (2).png';
import hdrImg6 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (6).png';
import hdrImg3 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (3).png';
import hdrImg5 from '../assets/4b93d396f30b3dd2d37300ce54e4a0d8 2 (5).png';


const ALL_PRODUCTS_DB = [
  { id: '1', name: 'Weber Master-Touch GBS Premium E-5770', price: 402300, img: hdrImg2, type: 'Электрический', tags: ['Хит'] },
  { id: '2', name: 'Угольный гриль Napoleon', price: 250000, img: hdrImg6, type: 'Угольный', tags: ['New'] },
  { id: '3', name: 'Газовый гриль Char-Broil', price: 180000, img: hdrImg3, type: 'Газовый', tags: ['Акция'] },
  { id: '4', name: 'Керамический гриль Big Green Egg', price: 500000, img: hdrImg3, type: 'Керамический', tags: ['Хит'] },
  { id: '5', name: 'Щипцы для гриля Weber', price: 5000, img: hdrImg5, type: 'Аксессуары', tags: [] },
];

function Header() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isStoresOpen, setIsStoresOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);


  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);


  const { cartCount } = useCart();
  const { user, logout, openAuthModal } = useAuth();


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) setIsSticky(true);
      else setIsSticky(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.length > 1) {
      const filtered = ALL_PRODUCTS_DB.filter(item =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (product) => {
    setSearchResults([product]);
    setSuggestions([]);
    setIsSearchModalOpen(true);
    setSearchQuery(product.name);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.length > 0) {
      const results = ALL_PRODUCTS_DB.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(results);
      setIsSearchModalOpen(true);
      setSuggestions([]);
    }
  };

  return (
    <>
      <header className={`site-header ${isSticky ? 'sticky' : ''}`}>


        <div className="header-top">
          <div className="container">
            <div className="header-top-links">
              <Link to="/">На главную</Link>
              <a href="#">О компании</a>
              <a href="#">Гарантия</a>
              <a href="#">Доставка</a>


              <div
                className="stores-menu-container"
                onMouseEnter={() => setIsStoresOpen(true)}
                onMouseLeave={() => setIsStoresOpen(false)}
              >
                <a href="#" onClick={(e) => e.preventDefault()}>Магазины</a>
                {isStoresOpen && <StoresDropdown />}
              </div>

              <a href="#">Контакты</a>
            </div>


            <div className="header-top-auth">
              {user ? (
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span>Здравствуйте, <strong>{user.name}</strong>!</span>
                  <button
                    onClick={logout}
                    style={{ background: 'none', border: 'none', color: '#e60028', cursor: 'pointer', fontSize: '12px' }}
                  >
                    Выйти
                  </button>
                </div>
              ) : (
                <a href="#" onClick={(e) => { e.preventDefault(); openAuthModal(); }}>
                  Здравствуйте, авторизуйтесь
                </a>
              )}
            </div>

          </div>
        </div>


        <div className="header-main">
          <div className="container">



            <Link to="/" className="logo">WHOGRILL</Link>

            <div className="header-contacts">
              <span>+7 (495) 123-21-34</span>
              <small>Бесплатный выезд</small>
            </div>


            <div className="search-wrapper">
              <form className="search-form" onSubmit={handleSearchSubmit}>
                <input
                  type="text"
                  placeholder="Поиск по товарам"
                  className="search-bar"
                  value={searchQuery}
                  onChange={handleInputChange}
                />
                <button type="submit">🔍</button>
              </form>
              {suggestions.length > 0 && (
                <div className="search-suggestions">
                  {suggestions.map(product => (
                    <div key={product.id} className="suggestion-item" onClick={() => handleSuggestionClick(product)}>
                      <img src={product.img} alt="" />
                      <span>{product.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="header-info">
              <div className="work-time">
                <span>Обратный звонок</span>
                <small>10:00 - 22:00</small>
              </div>
              <Link to="/compare" className="compare">📊 <small>Сравнение</small></Link>
              <Link to="/cart" className="cart">
                🛒 <small>Корзина {cartCount > 0 && `(${cartCount})`}</small>
              </Link>
            </div>
          </div>
        </div>


        <nav className="header-nav">
          <div className="container">
            {isSticky && <Link to="/" className="sticky-logo">WHOGRILL</Link>}

            <div className="catalog-menu-container" onMouseLeave={() => setIsMenuOpen(false)}>
              <a href="#" className="catalog-btn" onMouseEnter={() => setIsMenuOpen(true)}>☰ КАТАЛОГ</a>
              {isMenuOpen && <MegaMenu />}
            </div>

            <Link to="/category/ugolnie">Угольные Грили</Link>
            <Link to="/category/gazovie">Газовые Грили</Link>
            <Link to="/category/keramicheskie">Керамические Грили</Link>
            <Link to="/category/modulnie">Модульные Грили-Кухни</Link>
            <Link to="/category/electricheskie">Электрические</Link>
            <Link to="/category/ulichnoe">Уличное Оборудование</Link>
            <Link to="/category/aksessuary">Аксессуары</Link>
            <Link to="/category/sale" className="sale-btn">РАСПРОДАЖА</Link>
          </div>
        </nav>



      </header>


      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        results={searchResults}
        query={searchQuery}
      />
    </>
  );
}

export default Header;