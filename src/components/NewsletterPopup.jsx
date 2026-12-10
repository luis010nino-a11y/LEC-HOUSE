import React, { useState, useEffect } from 'react';
import './NewsletterPopup.css';

const NewsletterPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Check if the user has already seen or closed the popup across all sessions
    const hasSeenPopup = localStorage.getItem('lecHouseNewsletterSeen');
    
    if (!hasSeenPopup) {
      // Show popup after 3 seconds
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('lecHouseNewsletterSeen', 'true');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    // Verificar si ya se registró desde este dispositivo para evitar duplicados
    const registeredEmails = JSON.parse(localStorage.getItem('lecHouseRegisteredEmails') || '[]');
    if (registeredEmails.includes(email.toLowerCase())) {
      setErrorMsg('Este correo ya se encuentra registrado en nuestra lista VIP.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      const encode = (data) => {
        return Object.keys(data)
          .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
          .join('&');
      };

      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({
          "form-name": "VIP-Suscripciones",
          "Correo_VIP": email
        })
      });

      if (response.ok) {
        setSubmitted(true);
        localStorage.setItem('lecHouseNewsletterSeen', 'true');
        
        registeredEmails.push(email.toLowerCase());
        localStorage.setItem('lecHouseRegisteredEmails', JSON.stringify(registeredEmails));
        
        setTimeout(() => {
          setIsOpen(false);
        }, 4000);
      } else {
        setErrorMsg('Ocurrió un error al registrar tu correo. Por favor intenta de nuevo.');
      }
    } catch (error) {
      setErrorMsg('Error de conexión. Por favor verifica tu internet e intenta de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="newsletter-overlay">
      <div className="newsletter-modal">
        <button className="newsletter-close" onClick={handleClose}>✕</button>
        
        {!submitted ? (
          <div className="newsletter-content">
            <h2 className="newsletter-title notranslate" translate="no">LEC HOUSE</h2>
            <h3 className="newsletter-subtitle">ACCESO EXCLUSIVO</h3>
            <p className="newsletter-text">
              Sé el primero en enterarte de nuestros próximos drops, piezas exclusivas y preventas limitadas.
            </p>
            
            <form 
              name="VIP-Suscripciones"
              onSubmit={handleSubmit} 
              className="newsletter-form"
              data-netlify="true"
            >
              <input type="hidden" name="form-name" value="VIP-Suscripciones" />
              <input 
                type="email" 
                name="Correo_VIP"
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
              {errorMsg && <p style={{ color: '#ff4444', fontSize: '0.8rem', margin: '0' }}>{errorMsg}</p>}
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
