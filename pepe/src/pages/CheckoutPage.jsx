

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './CheckoutPage.css';
import { useCart } from '../context/CartContext';
import Modal from '../components/Modal';

function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();


  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    paymentMethod: 'card_online'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.address) {
      alert("Сураныч, бардык талааларды толтуруңуз!");
      return;
    }


    setIsSuccessOpen(true);
  };


  const handleCloseSuccess = () => {
    setIsSuccessOpen(false);
    clearCart();
    navigate('/');
  };

  if (cartItems.length === 0 && !isSuccessOpen) {
    return (
      <div className="checkout-empty">
        <h2>Корзина бош</h2>
        <Link to="/" className="back-btn">Каталогго кайтуу</Link>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <nav className="breadcrumbs">
        <Link to="/">Главная</Link> / <Link to="/cart">Корзина</Link> / <span>Оформление заказа</span>
      </nav>

      <h1>Оформление заказа</h1>

      <form className="checkout-layout" onSubmit={handleSubmit}>


        <div className="checkout-form">
          <div className="form-section">
            <h3>1. Контактные данные</h3>
            <div className="form-group">
              <label>ФИО *</label>
              <input type="text" name="name" placeholder="Иван Иванов" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Телефон *</label>
                <input type="tel" name="phone" placeholder="+996 (XXX) XX-XX-XX" value={formData.phone} onChange={handleInputChange} required />
              </div>
              <div className="form-group">
                <label>E-mail</label>
                <input type="email" name="email" placeholder="example@mail.ru" value={formData.email} onChange={handleInputChange} />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>2. Доставка</h3>
            <div className="form-group">
              <label>Адрес доставки *</label>
              <input type="text" name="address" placeholder="г. Бишкек, ул. Манаса, д. 10" value={formData.address} onChange={handleInputChange} required />
            </div>
            <div className="form-group">
              <label>Комментарий к заказу</label>
              <textarea name="comment" rows="3" placeholder="Домофон, этаж, и т.д."></textarea>
            </div>
          </div>

          <div className="form-section">
            <h3>3. Оплата</h3>
            <div className="payment-options">
              <label className={`payment-option ${formData.paymentMethod === 'card_online' ? 'active' : ''}`}>
                <input type="radio" name="paymentMethod" value="card_online" checked={formData.paymentMethod === 'card_online'} onChange={handleInputChange} />
                <span>Картой онлайн</span>
              </label>
              <label className={`payment-option ${formData.paymentMethod === 'cash' ? 'active' : ''}`}>
                <input type="radio" name="paymentMethod" value="cash" checked={formData.paymentMethod === 'cash'} onChange={handleInputChange} />
                <span>Наличными при получении</span>
              </label>
            </div>
          </div>
        </div>


        <div className="checkout-summary">
          <h3>Ваш заказ</h3>
          <div className="checkout-items-preview">
            {cartItems.map(item => (
              <div key={item.id} className="checkout-item-row">
                <span>{item.name} x {item.quantity}</span>
                <span>{(item.price * item.quantity).toLocaleString('ru-RU')} ₽</span>
              </div>
            ))}
          </div>
          <div className="summary-divider"></div>
          <div className="summary-row total">
            <span>Итого к оплате:</span>
            <span>{cartTotal.toLocaleString('ru-RU')} ₽</span>
          </div>

          <button type="submit" className="place-order-btn">
            Подтвердить заказ
          </button>

          <p className="policy-text">
            Нажимая на кнопку, вы соглашаетесь с <a href="#">условиями обработки персональных данных</a>.
          </p>
        </div>
      </form>


      <Modal isOpen={isSuccessOpen} onClose={handleCloseSuccess}>
        <div className="success-modal-content">
          <div className="success-icon-wrapper">
            <span className="success-check-icon">✔</span>
          </div>
          <h2>Рахмат, {formData.name}!</h2>
          <p className="success-message">Сиздин буйрутмаңыз кабыл алынды.</p>
          <p className="success-contact">Биз сиз менен <strong>{formData.phone}</strong> номери аркылуу байланышабыз.</p>

          <button className="success-close-btn" onClick={handleCloseSuccess}>
            Башкы бетке кайтуу
          </button>
        </div>
      </Modal>

    </div>
  );
}

export default CheckoutPage;