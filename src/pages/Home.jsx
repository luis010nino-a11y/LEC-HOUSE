import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HeroSection from '../components/HeroSection';
import Marquee from '../components/Marquee';
import ProductGrid from '../components/ProductGrid';
import SizeFilterBar from '../components/SizeFilterBar';
import FamiliaLecHouse from '../components/FamiliaLecHouse';
import { productsData } from '../data/products';
import { usePageTitle } from '../hooks/usePageTitle';
import { ALL_FILTER_SIZES, filterProductsBySize } from '../utils/sizeFilter';

const TIKTOK_SCRIPT_SRC = 'https://www.tiktok.com/embed.js';

const Home = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const tiktokSectionRef = useRef(null);
  const tiktokBlockRef = useRef(null);

  usePageTitle('', {
    description: 'LEC HOUSE — Nuevo drop APOCALIPSIS. Camisetas boxy fit heavyweight y jeans baggy con envío gratis a toda Colombia.'
  });

  const rawSize = searchParams.get('talla')?.toUpperCase();
  const selectedSize = rawSize && ALL_FILTER_SIZES.includes(rawSize) ? rawSize : null;

  const handleSelectSize = (size) => {
    const nextParams = new URLSearchParams(searchParams);
    if (size) {
      nextParams.set('talla', size);
    } else {
      nextParams.delete('talla');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const dropProducts = productsData.filter(p => p.category === 'new_drop');
  const filteredDropProducts = filterProductsBySize(dropProducts, selectedSize);
  const tshirts = filteredDropProducts.filter(p => p.type === 'tshirt');
  const jeans = filteredDropProducts.filter(p => p.type === 'jeans');
  const hasVisibleProducts = tshirts.length > 0 || jeans.length > 0;

  useEffect(() => {
    const container = tiktokSectionRef.current;
    if (!container) return;

    const loadOrRenderTikTok = () => {
      if (window.tiktokEmbed?.lib?.render && tiktokBlockRef.current) {
        window.tiktokEmbed.lib.render([tiktokBlockRef.current]);
        return;
      }
      if (!document.querySelector(`script[src="${TIKTOK_SCRIPT_SRC}"]`)) {
        const script = document.createElement('script');
        script.src = TIKTOK_SCRIPT_SRC;
        script.async = true;
        document.body.appendChild(script);
      }
    };

    if (!('IntersectionObserver' in window)) {
      loadOrRenderTikTok();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          loadOrRenderTikTok();
          observer.disconnect();
        }
      },
      { rootMargin: '250px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <HeroSection />
      <Marquee />
      <div style={{ backgroundColor: 'var(--bg-primary)', paddingTop: '2.5rem' }}>
        <SizeFilterBar
          products={dropProducts}
          selectedSize={selectedSize}
          onSelectSize={handleSelectSize}
        />

        {hasVisibleProducts ? (
          <>
            {(!selectedSize || tshirts.length > 0) && tshirts.length > 0 && (
              <ProductGrid eyebrow={`${t('nav_drop')} • APOCALIPSIS`} title="BOXY FIT" products={tshirts} />
            )}
            {(!selectedSize || jeans.length > 0) && jeans.length > 0 && (
              <ProductGrid eyebrow={`${t('nav_drop')} • APOCALIPSIS`} title="JEANS" products={jeans} />
            )}
          </>
        ) : (
          <div className="size-filter-empty-state">
            <p className="size-filter-empty-text">
              No hay prendas disponibles en talla {selectedSize}.
            </p>
            <button
              type="button"
              className="btn-outline"
              onClick={() => handleSelectSize(null)}
            >
              VER TODAS LAS PRENDAS
            </button>
          </div>
        )}

        <FamiliaLecHouse title={t('nav_alt')} />

        <div ref={tiktokSectionRef} style={{ padding: '4rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-primary)' }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: '700',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'var(--text-primary, #ffffff)',
            marginBottom: '2rem',
            fontFamily: 'var(--font-heading)'
          }}>
            SÍGUENOS EN TIKTOK
          </h2>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '0 auto' }}>
            <blockquote
              ref={tiktokBlockRef}
              className="tiktok-embed"
              cite="https://www.tiktok.com/@lec_house"
              data-unique-id="lec_house"
              data-embed-type="creator"
              style={{ maxWidth: '780px', minWidth: '288px', width: '100%' }}
            >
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
