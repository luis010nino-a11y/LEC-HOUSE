import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import './NewsletterPopup.css';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const safeGetItem = (key, fallback = null) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};

const safeSetItem = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
};

const NewsletterPopup = () => {
  const { pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [botField, setBotField] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    if (pathname === '/checkout') return;
    const hasSeenPopup = safeGetItem('lecHouseNewsletterSeen');
    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    safeSetItem('lecHouseNewsletterSeen', 'true');
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase().slice(0, 254);
    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      setErrorMsg('Por favor ingresa un correo electrónico válido.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const encode = (data) =>
        Object.keys(data)
          .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
          .join('&');

      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'VIP-Suscripciones',
          'bot-field': botField,
          'Correo_VIP': normalizedEmail
        })
      });

      if (response.ok) {
        setSubmitted(true);
        safeSetItem('lecHouseNewsletterSeen', 'true');
        closeTimerRef.current = setTimeout(() => {
          setIsOpen(false);
        }, 4000);
      } else {
        setErrorMsg('Ocurrió un error al registrar tu correo. Por favor intenta de nuevo.');
      }
    } catch {
      setErrorMsg('Error de conexión. Por favor verifica tu internet e intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="newsletter-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="newsletter-modal" role="dialog" aria-modal="true" aria-label="Acceso exclusivo LEC HOUSE">
        <button type="button" className="newsletter-close" aria-label="Cerrar" onClick={handleClose}>✕</button>

        {!submitted ? (
          <div className="newsletter-content">
            <h2 className="newsletter-title notranslate" translate="no">LEC HOUSE</h2>
            <h3 className="newsletter-subtitle">ACCESO EXCLUSIVO</h3>
            <p className="newsletter-text">
              Sé el primero en enterarte de nuestros próximos drops y piezas exclusivas.
            </p>

            <form
              name="VIP-Suscripciones"
              onSubmit={handleSubmit}
              className="newsletter-form"
            >
              <input type="hidden" name="form-name" value="VIP-Suscripciones" />
              <div style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }} aria-hidden="true">
                <label>
                  No llenar este campo:
                  <input
                    type="text"
                    name="bot-field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </label>
              </div>
              <input
                type="email"
                name="Correo_VIP"
                aria-label="Correo electrónico VIP"
                autoComplete="email"
                maxLength={254}
                placeholder="Ingresa tu correo electrónico"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMsg('');
                }}
                required
                className="newsletter-input"
                disabled={isLoading}
              />
              {errorMsg && (
                <p role="alert" style={{ color: '#ff4444', fontSize: '0.8rem', margin: '0' }}>
                  {errorMsg}
                </p>
              )}
              <button type="submit" className="newsletter-btn" disabled={isLoading}>
                {isLoading ? 'REGISTRANDO...' : 'SUSCRIBIRME'}
              </button>
            </form>
          </div>
        ) : (
          <div className="newsletter-content newsletter-success">
            <h2 className="newsletter-title notranslate" translate="no">LEC HOUSE</h2>
            <h3 className="newsletter-subtitle" style={{ marginTop: '2rem', color: '#fff' }}>BIENVENIDO AL CULTO</h3>
            <p className="newsletter-text" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
              Tu correo ha sido añadido a la lista VIP con éxito.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsletterPopup;
