import { useSale } from '../context/saleHelpers';
import './Marquee.css';

const Marquee = () => {
  const { isSaleActive } = useSale();
  const leadMessage = isSaleActive
    ? 'DESCUENTOS ACTIVOS AHORA • HASTA 20% OFF EN TODA LA TIENDA'
    : 'HOY 6:00 PM HORA BOGOTÁ • DESCUENTOS HASTA 20% OFF';

  const messages = [
    leadMessage,
    'NUEVO DROP APOCALIPSIS',
    'ENVÍO GRATIS A TODA COLOMBIA',
    'ESTO ES PARA PERSONAS QUE NO PERTENECEN A ESTE MUNDO'
  ];
  const combinedText = `${messages.join(' ✦ ')} ✦ `;
  const content = Array(3).fill(combinedText).join('');

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        <span>{content}</span>
        <span aria-hidden="true">{content}</span>
      </div>
    </div>
  );
};

export default Marquee;
