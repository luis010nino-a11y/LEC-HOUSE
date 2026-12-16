import { useEffect } from 'react';
import './SizeGuide.css';

const SizeGuide = ({ isOpen, onClose, productType = 'tshirt' }) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isJeans = productType === 'jeans';

  return (
    <div className="size-guide-overlay" onClick={onClose}>
      <div
        className="size-guide-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Guía de Tallas"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="size-guide-close" aria-label="Cerrar guía de tallas" onClick={onClose}>×</button>
        <h2 className="size-guide-title">Guía de Tallas</h2>
        <p className="size-guide-subtitle">
          {isJeans ? 'Fit: Baggy / Wide-Leg (Heavy Denim)' : 'Fit: Boxy / Oversize (Savage Style)'}
        </p>

        {isJeans ? (
          <>
            <table className="size-table">
              <thead>
                <tr>
                  <th>Talla</th>
                  <th>Cintura (cm)</th>
                  <th>Largo (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>6</td><td>34</td><td>102</td></tr>
                <tr><td>8</td><td>36</td><td>104</td></tr>
                <tr><td>12</td><td>40</td><td>108</td></tr>
                <tr><td>14</td><td>42</td><td>110</td></tr>
              </tbody>
            </table>

            <div className="size-guide-info">
              <p>* Medidas aproximadas tomadas con la prenda en plano (cintura de lado a lado).</p>
              <p>* Silueta amplia y caída suelta; pide tu talla habitual para look baggy.</p>
            </div>
          </>
        ) : (
          <>
            <table className="size-table">
              <thead>
                <tr>
                  <th>Talla</th>
                  <th>Ancho (cm)</th>
                  <th>Largo (cm)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>S</td><td>56</td><td>72</td></tr>
                <tr><td>M</td><td>59</td><td>74</td></tr>
                <tr><td>L</td><td>62</td><td>76</td></tr>
                <tr><td>XL</td><td>65</td><td>78</td></tr>
              </tbody>
            </table>

            <div className="size-guide-info">
              <p>* Medidas tomadas con la prenda en plano.</p>
              <p>* El ancho se mide de axila a axila.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SizeGuide;
