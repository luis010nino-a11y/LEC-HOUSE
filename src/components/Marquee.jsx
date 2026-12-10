import React from 'react';
import './Marquee.css';

const Marquee = () => {
  const text1 = "ESTO ES PARA PERSONAS QUE NO PERTENECEN A ESTE MUNDO";
  const text2 = "ENVÍO GRATIS A TODA COLOMBIA";
  const separator = " ✦ ";
  
  // Intercalamos los dos mensajes
  const combinedText = `${text1}${separator}${text2}${separator}`;
  const content = Array(4).fill(combinedText).join("");

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        <span>{content}</span>
        <span>{content}</span>
      </div>
    </div>
  );
};

export default Marquee;
