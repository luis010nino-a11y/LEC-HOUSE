import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { productsData } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import FamiliaLecHouse from '../components/FamiliaLecHouse';

const Shop = () => {
  const { category, collectionId } = useParams();
  const { t } = useTranslation();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    let filtered = productsData;
    let pageTitle = t('nav_shop');

    if (category) {
      filtered = productsData.filter(p => p.category === category);
      pageTitle = category === 'new_drop' ? t('nav_drop') : t('nav_alt');
    }

    setFilteredProducts(filtered);
    setTitle(pageTitle);
  }, [category, collectionId, t]);

  return (
    <div style={{ paddingTop: '100px', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      {category === 'alternatives' ? (
        <FamiliaLecHouse title={title} />
      ) : filteredProducts.length > 0 ? (
        <ProductGrid title={title} products={filteredProducts} />
      ) : (
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '5rem' }}>No hay productos en esta sección.</p>
      )}
    </div>
  );
};

export default Shop;

