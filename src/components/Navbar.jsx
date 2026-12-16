import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCurrency, getFlagEmoji } from '../context/currencyHelpers';
import { useCart } from '../context/cartHelpers';
import './Navbar.css';

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const { currency, setCurrency, setLanguage, countryCode } = useCurrency();
  const { cartItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [openMenuPath, setOpenMenuPath] = useState(null);
  const [flagFailedCountry, setFlagFailedCountry] = useState(null);
  const location = useLocation();
  const menuOpen = openMenuPath === location.pathname;
  const setMenuOpen = (next) => {
    setOpenMenuPath(prev => {
      const resolved = typeof next === 'function' ? next(prev === location.pathname) : next;
      return resolved ? location.pathname : null;
    });
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
  };

  const handleCurrencyChange = (e) => {
    setCurrency(e.target.value);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenuPath(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const showFlagImg = flagFailedCountry !== countryCode;

  const renderSelectors = (extraClass) => (
    <div className={`settings-selectors ${extraClass}`}>
      {showFlagImg ? (
        <img
          src={`https://flagcdn.com/w20/${countryCode.toLowerCase()}.png`}
          alt={countryCode}
          width={20}
          height={15}
          style={{ width: '20px', height: 'auto', borderRadius: '2px' }}
          onError={() => setFlagFailedCountry(countryCode)}
        />
      ) : (
        <span aria-label={countryCode} style={{ fontSize: '0.9rem', lineHeight: 1 }}>
          {getFlagEmoji(countryCode)}
        </span>
      )}
      <select className="minimal-select" aria-label="Idioma" value={i18n.language} onChange={handleLanguageChange}>
        <option value="es">ES</option>
        <option value="en">EN</option>
        <option value="ja">JA</option>
        <option value="fr">FR</option>
      </select>
      <span className="separator">/</span>
      <select className="minimal-select" aria-label="Moneda" value={currency} onChange={handleCurrencyChange}>
        <option value="COP">COP</option>
        <option value="USD">USD</option>
        <option value="EUR">EUR</option>
        <option value="JPY">JPY</option>
        <option value="MXN">MXN</option>
        {!['COP', 'USD', 'EUR', 'JPY', 'MXN'].includes(currency) && (
          <option value={currency}>{currency}</option>
        )}
      </select>
    </div>
  );

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className={`navbar visible ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" className="brand-logo notranslate" translate="no" onClick={() => setMenuOpen(false)}>
            LEC HOUSE
          </Link>
        </div>

        <button
          type="button"
          className="hamburger-btn"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(prev => !prev)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {location.pathname !== '/' && (
            <NavLink to="/" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_home')}</NavLink>
          )}
          <NavLink to="/shop/category/new_drop" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_drop')}</NavLink>
          <NavLink to="/shop/collection/almighty" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_archive')}</NavLink>
          <NavLink to="/shop/category/alternatives" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_alt')}</NavLink>
          <NavLink to="/about" className="nav-link" onClick={() => setMenuOpen(false)}>{t('nav_about')}</NavLink>
          {renderSelectors('mobile-only-selectors')}
        </div>

        <div className="navbar-actions">
          {renderSelectors('desktop-only-selectors')}
          <button
            type="button"
            className="cart-btn"
            aria-label={`Abrir carrito (${totalCount})`}
            onClick={() => setIsCartOpen(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
            ({totalCount})
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
