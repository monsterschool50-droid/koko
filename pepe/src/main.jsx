import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './App.css';
import { CartProvider } from './context/CartContext';
import { ComparisonProvider } from './context/ComparisonContext';
import { NotificationProvider } from './context/NotificationContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ViewedProvider } from './context/ViewedContext';
import { AuthProvider } from './context/AuthContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <NotificationProvider>
      <AuthProvider> 
        <CartProvider>
          <ComparisonProvider>
            <FavoritesProvider>
              <ViewedProvider>
                <BrowserRouter>
                  <App />
                </BrowserRouter>
              </ViewedProvider>
            </FavoritesProvider>
          </ComparisonProvider>
        </CartProvider>
      </AuthProvider>
    </NotificationProvider>
  </React.StrictMode>
);