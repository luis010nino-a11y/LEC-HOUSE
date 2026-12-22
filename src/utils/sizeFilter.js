export const SHIRT_SIZES = ['S', 'M', 'L', 'XL'];
export const JEAN_SIZES = ['6', '8', '12', '14'];
export const ALL_FILTER_SIZES = [...SHIRT_SIZES, ...JEAN_SIZES];

export const getProductAvailableSizes = (product) => {
  if (!product) return [];

  if (Array.isArray(product.qualities) && product.qualities.length > 0) {
    const uniqueSizes = new Set();
    product.qualities.forEach((quality) => {
      if (Array.isArray(quality?.availableSizes)) {
        quality.availableSizes.forEach((size) => uniqueSizes.add(size));
      }
    });
    return Array.from(uniqueSizes);
  }

  return Array.isArray(product.availableSizes) ? Array.from(new Set(product.availableSizes)) : [];
};

export const productHasAvailableSize = (product, size) => {
  if (!size) return true;
  return getProductAvailableSizes(product).includes(size);
};

export const filterProductsBySize = (products, selectedSize) => {
  if (!Array.isArray(products)) return [];
  if (!selectedSize) return products;
  return products.filter((product) => productHasAvailableSize(product, selectedSize));
};

export const countProductsBySize = (products, sizes = ALL_FILTER_SIZES) => {
  const counts = {};
  sizes.forEach((size) => {
    counts[size] = 0;
  });

  if (!Array.isArray(products)) return counts;

  products.forEach((product) => {
    const availableSizes = getProductAvailableSizes(product);
    sizes.forEach((size) => {
      if (availableSizes.includes(size)) {
        counts[size] += 1;
      }
    });
  });

  return counts;
};
