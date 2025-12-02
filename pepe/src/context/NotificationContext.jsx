

import React, { createContext, useState, useContext } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState({
    isOpen: false,
    product: null,
    type: '', 
    message: ''
  });

  const showNotification = (product, type) => {
    let message = '';
    switch (type) {
      case 'cart':
        message = 'Товар корзинага кошулду!';
        break;
      case 'compare':
        message = 'Товар салыштырууга кошулду!';
        break;
      case 'favorite':
        message = 'Товар тандалмаларга кошулду!';
        break;
      default:
        message = 'Аракет аткарылды!';
    }

    setNotification({
      isOpen: true,
      product,
      type,
      message
    });
  };

  const closeNotification = () => {
    setNotification({ ...notification, isOpen: false });
  };

  return (
    <NotificationContext.Provider value={{ notification, showNotification, closeNotification }}>
      {children}
    </NotificationContext.Provider>
  );
};