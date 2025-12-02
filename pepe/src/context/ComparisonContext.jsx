

import React, { createContext, useState, useContext } from 'react';

const ComparisonContext = createContext();

export const useComparison = () => useContext(ComparisonContext);

export const ComparisonProvider = ({ children }) => {
  const [compareItems, setCompareItems] = useState([]);


  const toggleComparison = (product) => {
    setCompareItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
      
        return prevItems.filter((item) => item.id !== product.id);
      } else {
       
        if (prevItems.length >= 4) {
          alert("Сравнить можно максимум 4 товара");
          return prevItems;
        }
        return [...prevItems, product];
      }
    });
  };


  const isInComparison = (id) => {
    return compareItems.some((item) => item.id === id);
  };

  return (
    <ComparisonContext.Provider value={{ compareItems, toggleComparison, isInComparison }}>
      {children}
    </ComparisonContext.Provider>
  );
};