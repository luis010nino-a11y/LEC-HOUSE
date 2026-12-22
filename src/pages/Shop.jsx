import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { productsData } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import SizeFilterBar from '../components/SizeFilterBar';
import FamiliaLecHouse from '../components/FamiliaLecHouse';
import { usePageTitle } from '../hooks/usePageTitle';
import {
  ALL_FILTER_SIZES,
  filterProductsBySize,
  getProductAvailableSizes
} from '../utils/sizeFilter';

const Shop = () => {
  const { category, collectionId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useTranslation();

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

  const canFilterBySize = useMemo(
    () =>
      category !== 'alternatives' &&
      filteredProducts.some((p) => getProductAvailableSizes(p).length > 0),
    [category, filteredProducts]
  );

  const visibleProducts = useMemo(
    () => (canFilterBySize ? filterProductsBySize(filteredProducts, selectedSize) : filteredProducts),
    [canFilterBySize, filteredProducts, selectedSize]
  );

  const tshirts = splitDrop ? visibleProducts.filter(p => p.type === 'tshirt') : [];
  const jeans = splitDrop ? visibleProducts.filter(p => p.type === 'jeans') : [];

  return (
    <div style={{ paddingTop: '100px', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      {category === 'alternatives' ? (
        <FamiliaLecHouse title={title} showAll />
      ) : (
        <>
          {canFilterBySize && (
            <SizeFilterBar
              products={filteredProducts}
              selectedSize={selectedSize}
              onSelectSize={handleSelectSize}
            />
          )}

          {splitDrop ? (
            tshirts.length > 0 || jeans.length > 0 ? (
              <>
                {tshirts.length > 0 && (
                  <ProductGrid eyebrow={`${t('nav_drop')} • APOCALIPSIS`} title="BOXY FIT" products={tshirts} />
                )}
                {jeans.length > 0 && (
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
            )
          ) : visibleProducts.length > 0 ? (
            <ProductGrid title={title} products={visibleProducts} />
          ) : selectedSize && canFilterBySize ? (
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
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '5rem' }}>
              No hay productos en esta sección.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default Shop;
