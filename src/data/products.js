import { SITE_CONFIG } from '../config/siteConfig.js';

const apocalipsisShirtOrder = [7, 1, 8, 2, 9, 3, 10, 4, 11, 5, 12, 6];
const shirtSizes = ['S', 'M', 'L', 'XL'];
const jeanSizes = ['6', '8', '12', '14'];

const buildQualities = (calidad1Sizes, calidad2Sizes = shirtSizes) => [
  {
    id: 'calidad_1',
    label: 'CALIDAD 1',
    subtitle: 'Heavyweight Original',
    price: SITE_CONFIG.prices.calidad1,
    availableSizes: calidad1Sizes
  },
  {
    id: 'calidad_2',
    label: 'CALIDAD 2',
    subtitle: 'Tela Alternativa',
    price: SITE_CONFIG.prices.calidad2,
    availableSizes: calidad2Sizes
  }
];

const apocalipsisStock = {
  1: { availableSizes: [] },
  2: { availableSizes: ['S'] },
  3: { availableSizes: ['S', 'L'] },
  4: { availableSizes: ['M'], hasSecondQuality: true, secondQualitySizes: ['XL'] },
  5: { availableSizes: ['L'] },
  6: { availableSizes: ['S', 'M', 'L'] },
  7: { availableSizes: ['S', 'M'] },
  8: { availableSizes: ['S', 'M'] },
  9: { availableSizes: [], hasSecondQuality: true, secondQualitySizes: ['M', 'L'], onlySecondQuality: true },
  10: { availableSizes: ['S'] },
  11: { availableSizes: ['L'] },
  12: { availableSizes: ['S'] }
};

const apocalipsisShirts = apocalipsisShirtOrder.map((imgNum, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(2, '0');
  const stock = apocalipsisStock[num] || {};
  const availableSizes = stock.availableSizes ?? shirtSizes;
  const onlySecondQuality = !!stock.onlySecondQuality;

  return {
    id: 100 + num,
    name: `APOCALIPSIS #${padded}`,
    price: onlySecondQuality ? SITE_CONFIG.prices.calidad2 : SITE_CONFIG.prices.calidad1,
    images: [
      `/products/apocalipsis/apoc_${imgNum}_1.jpg`,
      `/products/apocalipsis/apoc_${imgNum}_2.jpg`
    ],
    category: 'new_drop',
    collection: 'apocalipsis',
    type: 'tshirt',
    sizes: shirtSizes,
    availableSizes,
    ...(stock.hasSecondQuality ? { qualities: buildQualities(availableSizes, stock.secondQualitySizes) } : {})
  };
});

const apocalipsisJeans = [17, 14, 18, 13, 19, 15, 20, 16, 21].map((imgNum, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(2, '0');

  return {
    id: 113 + idx,
    name: `APOCALIPSIS JEAN #${padded}`,
    price: SITE_CONFIG.prices.jeans,
    images: [
      `/products/apocalipsis/apoc_${imgNum}_1.jpg`,
      `/products/apocalipsis/apoc_${imgNum}_2.jpg`
    ],
    category: 'new_drop',
    collection: 'apocalipsis',
    type: 'jeans',
    sizes: jeanSizes,
    availableSizes: jeanSizes
  };
});

const almightyArchive = [
  { id: 1, name: 'ALMIGHTY #01', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_1_1.jpg', '/products/prod_1_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 6, name: 'ALMIGHTY #02', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_6_1.jpg', '/products/prod_6_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 2, name: 'ALMIGHTY #03', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_2_1.jpg', '/products/prod_2_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 7, name: 'ALMIGHTY #04', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_7_1.jpg', '/products/prod_7_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 3, name: 'ALMIGHTY #05', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_3_1.jpg', '/products/prod_3_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 8, name: 'ALMIGHTY #06', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_8_1.jpg', '/products/prod_8_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 4, name: 'ALMIGHTY #07', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_4_1.jpg', '/products/prod_4_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 9, name: 'ALMIGHTY #08', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_9_1.jpg', '/products/prod_9_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 5, name: 'ALMIGHTY #09', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_5_1.jpg', '/products/prod_5_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 10, name: 'ALMIGHTY #10', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_10_1.jpg', '/products/prod_10_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 11, name: 'ALMIGHTY #11', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_11_1.jpg', '/products/prod_11_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 14, name: 'ALMIGHTY #12', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_14_1.jpg', '/products/prod_14_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 12, name: 'ALMIGHTY #13', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_12_1.jpg', '/products/prod_12_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 15, name: 'ALMIGHTY #14', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_15_1.jpg', '/products/prod_15_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] },
  { id: 13, name: 'ALMIGHTY #15', price: SITE_CONFIG.prices.calidad1, images: ['/products/prod_13_1.jpg', '/products/prod_13_2.jpg'], category: 'archive', collection: 'almighty', type: 'tshirt', sizes: shirtSizes, availableSizes: [] }
];

export const productsData = [...apocalipsisShirts, ...apocalipsisJeans, ...almightyArchive];
