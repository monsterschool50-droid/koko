

import React, { useState, useEffect, useRef } from 'react';
import './ShareButton.css';

function ShareButton() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentUrl = window.location.href; 
  const title = "Посмотрите этот список товаров на WHOGRILL!";

  const shareLinks = [
    {
      name: 'WhatsApp',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + currentUrl)}`
    },
    {
      name: 'Telegram',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Telegram_logo.svg',
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(title)}`
    },
    {
      name: 'VKontakte',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/2/21/VK.com-logo.svg',
      url: `https://vk.com/share.php?url=${encodeURIComponent(currentUrl)}`
    },
    {
      name: 'OK',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Odnoklassniki_Logo_2023.svg',
      url: `https://connect.ok.ru/offer?url=${encodeURIComponent(currentUrl)}&title=${encodeURIComponent(title)}`
    }
  ];

  const copyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    alert("Шилтеме копияланды!");
    setIsOpen(false);
  };


  const toggleOpen = (e) => {
    e.stopPropagation(); 
    setIsOpen(!isOpen);
  };
 

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside); 
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="share-container" ref={dropdownRef}>
      <button 
        className={`action-btn share-btn ${isOpen ? 'active' : ''}`} 
        onClick={toggleOpen} 
      >
        Поделиться
      </button>

      {isOpen && (
        <div className="share-dropdown">
          <div className="share-header">Поделиться ссылкой:</div>
          
          <div className="share-icons-grid">
            {shareLinks.map((network) => (
              <a 
                key={network.name}
                href={network.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="share-icon-link"
                title={network.name}
                onClick={() => setIsOpen(false)}
              >
                <img src={network.icon} alt={network.name} />
                <span>{network.name}</span>
              </a>
            ))}
          </div>

          <div className="share-copy" onClick={copyLink}>
            🔗 Скопировать ссылку
          </div>
        </div>
      )}
    </div>
  );
}

export default ShareButton;