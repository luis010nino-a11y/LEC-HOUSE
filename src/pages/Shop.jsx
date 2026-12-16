import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { productsData } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import FamiliaLecHouse from '../components/FamiliaLecHouse';
import { usePageTitle } from '../hooks/usePageTitle';

const Shop = () => {
  const { category, collectionId } = useParams();
  const { t } = useTranslation();

  const { filteredProducts, title, splitDrop } = useMemo(() => {
    if (collectionId) {
      const normalized = collectionId.toLowerCase();
      return {
        filteredProducts: productsData.filter(p => p.collection === normalized),
        title: normalized === 'almighty' ? t('nav_archive') : collectionId.toUpperCase(),
        splitDrop: normalized === 'apocalipsis'
      };
    }

    if (category) {
      let pageTitle = t('nav_shop');
      if (category === 'new_drop') pageTitle = t('nav_drop');
      else if (category === 'archive') pageTitle = t('nav_archive');
      else if (category === 'alternatives') pageTitle = t('nav_alt');

      return {
        filteredProducts: productsData.filter(p => p.category === category),
        title: pageTitle,
        splitDrop: category === 'new_drop'
      };
    }

    return {
      filteredProducts: productsData,
      title: t('nav_shop'),
      splitDrop: false
    };
  }, [category, collectionId, t]);

  usePageTitle(title);

  const tshirts = splitDrop ? filteredProducts.filter(p => p.type === 'tshirt') : [];
  const jeans = splitDrop ? filteredProducts.filter(p => p.type === 'jeans') : [];

  return (
    <div style={{ paddingTop: '100px', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      {category === 'alternatives' ? (
        <FamiliaLecHouse title={title} showAll />
      ) : splitDrop ? (
        <>
          <ProductGrid eyebrow={`${t('nav_drop')} • APOCALIPSIS`} title="BOXY FIT" products={tshirts} />
          <ProductGrid eyebrow={`${t('nav_drop')} • APOCALIPSIS`} title="JEANS" products={jeans} />
        </>
      ) : filteredProducts.length > 0 ? (
        <ProductGrid title={title} products={filteredProducts} />
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '5rem' }}>
          No hay productos en esta sección.
        </p>
      )}
    </div>
  );
};

export default Shop;
