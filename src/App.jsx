import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CurrencyProvider } from './context/CurrencyContext';
import { SaleProvider } from './context/SaleContext';
import { CartProvider } from './context/CartContext';
import ErrorBoundary from './components/ErrorBoundary';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

const Home = lazy(() => import('./pages/Home'));
const Shop = lazy(() => import('./pages/Shop'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const GenericPage = lazy(() => import('./pages/GenericPage'));
const Checkout = lazy(() => import('./pages/Checkout'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ChatBot = lazy(() => import('./components/ChatBot'));
const NewsletterPopup = lazy(() => import('./components/NewsletterPopup'));

const RouteFallback = () => (
  <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', letterSpacing: '0.12em', fontSize: '0.8rem' }}>
    CARGANDO...
  </div>
);

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
};

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language) {
      document.documentElement.lang = i18n.language;
    }
  }, [i18n.language]);

  return (
    <ErrorBoundary>
      <CurrencyProvider>
        <SaleProvider>
          <CartProvider>
            <Router>
              <ScrollToTop />
              <Suspense fallback={null}>
                <NewsletterPopup />
              </Suspense>
              <div className="app-container">
                <Navbar />
                <CartDrawer />
                <main>
                  <Suspense fallback={<RouteFallback />}>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/shop/all" element={<Shop />} />
                      <Route path="/shop/category/:category" element={<Shop />} />
                      <Route path="/shop/collection/:collectionId" element={<Shop />} />
                      <Route path="/product/:id" element={<ProductDetails />} />
                      <Route path="/checkout" element={<Checkout />} />
                      <Route path="/about" element={<GenericPage titleKey="nav_about" contentKey="about_content" />} />
                      <Route path="/faq" element={<FaqPage />} />
                      <Route
                        path="/shipping"
                        element={
                          <GenericPage
                            titleKey="footer_shipping"
                            content="El envío es totalmente gratis a cualquier parte de Colombia. Las devoluciones se realizarán única y exclusivamente por fallas de fábrica, sin excepciones."
                          />
                        }
                      />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </main>
                <Suspense fallback={null}>
                  <ChatBot />
                </Suspense>
                <Footer />
              </div>
            </Router>
          </CartProvider>
        </SaleProvider>
      </CurrencyProvider>
    </ErrorBoundary>
  );
}

export default App;
