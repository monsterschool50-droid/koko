// src/components/AuthModal.jsx

import React, { useState } from 'react';
import Modal from './Modal';
import { useAuth } from '../context/AuthContext';
import './AuthModal.css'; // CSS кийинки кадамда

function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, login } = useAuth();
  
 
  const [activeTab, setActiveTab] = useState('login');
  

  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
  
    if (activeTab === 'login') {
  
      login({ name: 'Урматтуу кардар', email: formData.email });
    } else {
   
      if (!formData.name) return alert("Атыңызды жазыңыз!");
      login({ name: formData.name, email: formData.email });
    }
  };

  return (
    <Modal isOpen={isAuthModalOpen} onClose={closeAuthModal}>
      <div className="auth-modal-content">
        
       
        <div className="auth-tabs">
          <button 
            className={activeTab === 'login' ? 'active' : ''} 
            onClick={() => setActiveTab('login')}
          >
            Вход
          </button>
          <button 
            className={activeTab === 'register' ? 'active' : ''} 
            onClick={() => setActiveTab('register')}
          >
            Регистрация
          </button>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          
        
          {activeTab === 'register' && (
            <div className="form-group">
              <label>Ваше имя</label>
              <input 
                type="text" 
                name="name" 
                placeholder="Иван" 
                value={formData.name}
                onChange={handleInputChange}
              />
            </div>
          )}

          <div className="form-group">
            <label>E-mail</label>
            <input 
              type="email" 
              name="email" 
              placeholder="example@mail.ru" 
              value={formData.email}
              onChange={handleInputChange}
              required 
            />
          </div>

          <div className="form-group">
            <label>Пароль</label>
            <input 
              type="password" 
              name="password" 
              placeholder="********" 
              value={formData.password}
              onChange={handleInputChange}
              required 
            />
          </div>

          <button type="submit" className="auth-submit-btn">
            {activeTab === 'login' ? 'Войти' : 'Зарегистрироваться'}
          </button>
        
        </form>
      </div>
    </Modal>
  );
}

export default AuthModal;