import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrency, getFlagEmoji } from '../context/CurrencyContext';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { currency, setCurrency, countryCode } = useCurrency();
  const { cartItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const handleCurrencyChange = (e) => {
    setCurrency(e.target.value);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHomePage = location.pathname === '/';
  const showMenu = !isHomePage || scrolled;

  return (
    <nav className={`navbar ${showMenu ? 'visible' : 'hidden'} ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" className="brand-logo notranslate" translate="no" onClick={() => setMenuOpen(false)}>LEC HOUSE</Link>
        </div>

        {/* Botón Hamburguesa solo visible en móvil */}
        <button className="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {location.pathname !== '/' && (
            <Link to="/" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_home')}</Link>
          )}
          <Link to="/shop/category/new_drop" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_drop')}</Link>
          <Link to="/shop/category/alternatives" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_alt')}</Link>
          <Link to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_about')}</Link>
        </div>
        <div className="navbar-actions">
          <div className="settings-selectors">
            <img 
              src={`https://flagcdn.com/w20/${countryCode.toLowerCase()}.png`} 
              alt={countryCode} 
              style={{ width: '20px', borderRadius: '2px' }} 
            />
            <select className="minimal-select" value={i18n.language} onChange={handleLanguageChange}>
              <option value="es">ES</option>
              <option value="en">EN</option>
              <option value="ja">JA</option>
              <option value="fr">FR</option>
            </select>
            <span className="separator">/</span>
            <select className="minimal-select" value={currency} onChange={handleCurrencyChange}>
              <option value="COP">COP</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
              <option value="JPY">JPY</option>
              <option value="MXN">MXN</option>
              {/* Si detectamos una moneda rara, la añadimos dinámicamente al menú */}
              {!['COP','USD','EUR','JPY','MXN'].includes(currency) && (
                <option value={currency}>{currency}</option>
              )}
            </select>
          </div>
          <button className="cart-btn" onClick={() => setIsCartOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
