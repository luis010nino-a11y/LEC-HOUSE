import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SITE_CONFIG } from '../config/siteConfig';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h2 className="footer-logo notranslate" translate="no">{SITE_CONFIG.brandName}</h2>
          <p className="footer-desc">{t('footer_desc')}</p>
        </div>

        <div className="footer-links-container">
          <div className="footer-col">
            <h4>{t('footer_shop')}</h4>
            <Link to="/shop/category/new_drop">{t('nav_drop')}</Link>
            <Link to="/shop/collection/almighty">{t('nav_archive')}</Link>
            <Link to="/shop/category/alternatives">{t('nav_alt')}</Link>
          </div>

          <div className="footer-col">
            <h4>{t('footer_support')}</h4>
            <Link to="/faq">{t('footer_faq')}</Link>
            <Link to="/shipping">{t('footer_shipping')}</Link>
          </div>

          <div className="footer-col">
            <h4>{t('footer_connect')}</h4>
            <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram ({SITE_CONFIG.instagramHandle})
            </a>
            <a href={SITE_CONFIG.tiktokUrl} target="_blank" rel="noopener noreferrer">
              TikTok ({SITE_CONFIG.tiktokHandle})
            </a>
            <a href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} <span translate="no" className="notranslate">Lec House</span>. {t('footer_rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
