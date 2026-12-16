import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';

const NotFound = () => {
  usePageTitle('Página no encontrada', { noindex: true });

  return (
    <div style={{ padding: '160px 5% 100px', minHeight: '75vh', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem' }}>
      <p className="num" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', letterSpacing: '0.2em' }}>ERROR 404</p>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
        PÁGINA NO ENCONTRADA
      </h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', fontSize: '1rem', lineHeight: 1.6 }}>
        La ruta que buscas no existe o fue movida. Explora nuestro drop actual.
      </p>
      <Link to="/shop/category/new_drop" className="btn-primary">
        VER NUEVO DROP
      </Link>
    </div>
  );
};

export default NotFound;
