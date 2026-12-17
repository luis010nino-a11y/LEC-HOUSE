import './Marquee.css';

const Marquee = () => {
  const messages = [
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
