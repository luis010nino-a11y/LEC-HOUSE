import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  const { t } = useTranslation();
  const panels = [
    { src: '/hero_models.jpg', position: 'center 50%', width: 707, height: 1024 },
    { src: '/hero_2.jpg', position: 'center 60%', width: 768, height: 1024 },
    { src: '/hero_3.jpg', position: 'center 50%', width: 768, height: 1024 }
  ];

  return (
    <section className="hero-section">
      <div className="hero-triptych">
        {panels.map((panel, index) => (
          <div key={panel.src} className="hero-panel">
            <img
              src={panel.src}
              alt={`Lec House Collection ${index + 1}`}
              width={panel.width}
              height={panel.height}
              fetchPriority={index <= 1 ? 'high' : 'auto'}
              decoding={index <= 1 ? 'sync' : 'async'}
              className="hero-image"
              style={{ objectPosition: panel.position }}
            />
            <div className="hero-overlay-panel"></div>
          </div>
        ))}
      </div>
      <div className="hero-content">
        <h1 className="hero-title">{t('hero_title')}</h1>
        <p className="hero-subtitle">{t('hero_subtitle')}</p>
        <div className="hero-actions">
          <Link to="/shop/category/new_drop" className="btn-primary">{t('btn_shop')}</Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
