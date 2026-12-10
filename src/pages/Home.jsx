import React from 'react';
import { useTranslation } from 'react-i18next';
import HeroSection from '../components/HeroSection';
import Marquee from '../components/Marquee';
import ProductGrid from '../components/ProductGrid';
import FamiliaLecHouse from '../components/FamiliaLecHouse';
import { productsData } from '../data/products';

const Home = () => {
  const { t } = useTranslation();
  const dropProducts = productsData.filter(p => p.category === 'new_drop');

  return (
    <>
      <HeroSection />
      <Marquee />
      <div style={{ backgroundColor: 'var(--bg-primary)', paddingTop: '2rem' }}>
        <ProductGrid title={t('nav_drop')} products={dropProducts} />
        
        

        <FamiliaLecHouse title={t('nav_alt')} />
        
        <div style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-primary)' }}>
          <h2 style={{ 
            fontSize: '2rem', 
            fontWeight: '900', 
            letterSpacing: '0.1em', 
            textTransform: 'uppercase', 
            color: 'var(--text-primary, #ffffff)',
            marginBottom: '2rem',
            fontFamily: 'system-ui, -apple-system, sans-serif'
          }}>
            SÍGUENOS EN TIKTOK
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 auto' }}>
            <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@lec_house" data-unique-id="lec_house" data-embed-type="creator" style={{ maxWidth: '780px', minWidth: '288px', width: '100%' }}>
              <section>
                <a target="_blank" rel="noopener noreferrer" href="https://www.tiktok.com/@lec_house?refer=creator_embed">@lec_house</a>
              </section>
            </blockquote>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;

