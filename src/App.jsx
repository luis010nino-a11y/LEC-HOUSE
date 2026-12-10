import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CurrencyProvider } from './context/CurrencyContext';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import GenericPage from './pages/GenericPage';
import Checkout from './pages/Checkout';
import NewsletterPopup from './components/NewsletterPopup';
import FaqPage from './pages/FaqPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language) {
      document.documentElement.lang = i18n.language;
    }
  }, [i18n.language]);

  // Seguridad Frontend Básica ("Anti-Bobos" y protección de assets)
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    const handleDragStart = (e) => e.preventDefault();
    
    // Deshabilitar teclas comunes de inspección/robo
    const handleKeyDown = (e) => {
      // F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        e.keyCode === 123 || 
        (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74)) || 
        (e.ctrlKey && e.keyCode === 85)
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('dragstart', handleDragStart);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('dragstart', handleDragStart);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <CurrencyProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <NewsletterPopup />
          <div className="app-container">
            <Navbar />
            <CartDrawer />
            <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop/all" element={<Shop />} />
              <Route path="/shop/category/:category" element={<Shop />} />
              <Route path="/shop/collection/:collectionId" element={<Shop />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/about" element={<GenericPage titleKey="nav_about" contentKey="about_content" />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/shipping" element={<GenericPage titleKey="footer_shipping" content="El envío es totalmente gratis a cualquier parte de Colombia. Las devoluciones se realizarán única y exclusivamente por fallas de fábrica, sin excepciones." />} />
              <Route path="*" element={<GenericPage titleKey="Página no encontrada" content="La ruta no existe." />} />
            </Routes>
          </main>
          <ChatBot />
          <Footer />
        </div>
      </Router>
      </CartProvider>
    </CurrencyProvider>
  );
}

export default App;
