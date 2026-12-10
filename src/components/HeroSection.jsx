import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  const { t } = useTranslation();
  const images = ['/hero_models.jpg', '/hero_2.jpg', '/hero_3.jpg'];

  return (
    <section className="hero-section">
      <div className="hero-triptych">
        {images.map((img, index) => (
          <div key={index} className="hero-panel">
            <img 
              src={img} 
              alt={`Lec House Collection ${index + 1}`} 
              className="hero-image" 
            />
            <div className="hero-overlay-panel"></div>
          </div>
        ))}
      </div>
      <div className="hero-content fade-in">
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
