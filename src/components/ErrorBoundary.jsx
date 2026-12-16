import { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#000',
          color: '#fff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1.5rem',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <h1 style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.12em' }}>LEC HOUSE</h1>
          <p style={{ color: '#a1a1a1', maxWidth: '460px' }}>
            Ocurrió un error inesperado al cargar esta sección.
          </p>
          <button
            type="button"
            className="btn-primary"
            onClick={() => window.location.assign('/')}
          >
            RECARGAR PÁGINA
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
