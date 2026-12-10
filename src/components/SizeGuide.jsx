import React from 'react';
import './SizeGuide.css';

const SizeGuide = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="size-guide-overlay" onClick={onClose}>
      <div className="size-guide-modal" onClick={(e) => e.stopPropagation()}>
        <button className="size-guide-close" onClick={onClose}>×</button>
        <h2 className="size-guide-title">Guía de Tallas</h2>
        <p className="size-guide-subtitle">Fit: Boxy / Oversize (Savage Style)</p>
        
        <table className="size-table">
          <thead>
            <tr>
              <th>Talla</th>
              <th>Ancho (cm)</th>
              <th>Largo (cm)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>S</td>
              <td>56</td>
              <td>72</td>
            </tr>
            <tr>
              <td>M</td>
              <td>59</td>
              <td>74</td>
            </tr>
            <tr>
              <td>L</td>
              <td>62</td>
              <td>76</td>
            </tr>
            <tr>
              <td>XL</td>
              <td>65</td>
              <td>78</td>
            </tr>
          </tbody>
        </table>
        
        <div className="size-guide-info">
          <p>* Medidas tomadas con la prenda en plano.</p>
          <p>* El ancho se mide de axila a axila.</p>
        </div>
      </div>
    </div>
  );
};

export default SizeGuide;
