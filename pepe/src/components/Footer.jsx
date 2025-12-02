

import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">


        <div className="footer-column">
          <Link to="/" className="footer-logo">WHOGRILL</Link>
          <p className="footer-desc">
            Интернет-магазин грилей и барбекю.
            Официальный дилер Weber, Napoleon, Char-Broil.
          </p>
          <div className="social-icons">
            <a href="#" className="social-icon">Instagram</a>
            <a href="#" className="social-icon">Facebook</a>
            <a href="#" className="social-icon">YouTube</a>
          </div>
        </div>


        <div className="footer-column">
          <h3>Каталог</h3>
          <ul>
            <li><Link to="/category/ugolnie">Угольные грили</Link></li>
            <li><Link to="/category/gazovie">Газовые грили</Link></li>
            <li><Link to="/category/keramicheskie">Керамические грили</Link></li>
            <li><Link to="/category/electricheskie">Электрические грили</Link></li>
            <li><Link to="/category/aksessuary">Аксессуары</Link></li>
          </ul>
        </div>


        <div className="footer-column">
          <h3>Покупателям</h3>
          <ul>
            <li><a href="#">О компании</a></li>
            <li><a href="#">Доставка и оплата</a></li>
            <li><a href="#">Гарантия</a></li>
            <li><a href="#">Контакты</a></li>
            <li><a href="#">Политика конфиденциальности</a></li>
          </ul>
        </div>


        <div className="footer-column">
          <h3>Контакты</h3>
          <div className="footer-contact-item">
            <span>📞</span>
            <a href="tel:+74951252149">+7 (495) 125-21-49</a>
          </div>
          <div className="footer-contact-item">
            <span>📍</span>
            <p>г. Москва, ул. Ленинская, д. 10</p>
          </div>
          <div className="footer-contact-item">
            <span>✉️</span>
            <a href="mailto:info@whogrill.ru">info@whogrill.ru</a>
          </div>
          <p className="work-hours">Ежедневно с 10:00 до 22:00</p>
        </div>

      </div>


      <div className="footer-bottom">
        <p>© 2025 WHOGRILL. Все права защищены.</p>
      </div>
    </footer>
  );
}

export default Footer;