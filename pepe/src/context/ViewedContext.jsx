

import React, { createContext, useState, useContext } from 'react';

const ViewedContext = createContext();

export const useViewed = () => useContext(ViewedContext);

export const ViewedProvider = ({ children }) => {
  const [viewedItems, setViewedItems] = useState([]);


  const addToViewed = (product) => {
    setViewedItems((prev) => {
  
      const filtered = prev.filter((item) => item.id !== product.id);
  
      return [product, ...filtered];
    });
  };


  const removeFromViewed = (id) => {
    setViewedItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ViewedContext.Provider value={{ viewedItems, addToViewed, removeFromViewed }}>
      {children}
    </ViewedContext.Provider>
  );
};