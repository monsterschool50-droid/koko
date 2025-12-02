import React from 'react';
import { Routes, Route } from 'react-router-dom';


import Header from './components/Header';
import Footer from './components/Footer';
import NotificationModal from './components/NotificationModal';
import AuthModal from './components/AuthModal';

// БЕТТЕР (PAGES)
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import FavoritesPage from './pages/FavoritesPage';
import ViewedProductsPage from './pages/ViewedProductsPage';
import PreorderPage from './pages/PreorderPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import ComparePage from './pages/ComparePage';
import CheckoutPage from './pages/CheckoutPage';


import { useNotification } from './context/NotificationContext';

function App() {

  const { notification, closeNotification } = useNotification();

  return (
    <div className="App">

      <Header />


      <main>
        <Routes>

          <Route path="/" element={<Home />} />


          <Route path="/category/:slug" element={<CategoryPage />} />


          <Route path="/product/:productId" element={<ProductDetailPage />} />


          <Route path="/favorites" element={<FavoritesPage />} />


          <Route path="/viewed" element={<ViewedProductsPage />} />


          <Route path="/preorder" element={<PreorderPage />} />


          <Route path="/compare" element={<ComparePage />} />


          <Route path="/cart" element={<CartPage />} />


          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </main>


      <Footer />




      <NotificationModal
        isOpen={notification.isOpen}
        onClose={closeNotification}
        product={notification.product}
        message={notification.message}
        type={notification.type}
      />


      <AuthModal />

    </div>
  );
}

export default App;