import React, { useState } from 'react';
import './FaqPage.css';

const FaqPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    question: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.question) return;

    const whatsappNumber = "573045753513";
    const message = `Hola LEC HOUSE, mi nombre es ${formData.name}. Tengo la siguiente duda:%0A%0A"${formData.question}"`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    window.open(whatsappUrl, '_blank');
    
    // Clear form after submission
    setFormData({ name: '', question: '' });
  };

  return (
    <div className="faq-container">
      <div className="faq-header">
        <h1 className="faq-title">PREGUNTAS FRECUENTES</h1>
        <p className="faq-subtitle">¿Tienes alguna duda sobre nuestros productos, envíos o tallas? Escríbenos directamente y te responderemos en minutos.</p>
      </div>

      <div className="faq-form-wrapper">
        <form onSubmit={handleSubmit} className="faq-form">
          <div className="faq-input-group">
            <label htmlFor="name">TU NOMBRE</label>
            <input 
              type="text" 
              id="name"
              name="name" 
              value={formData.name}
              onChange={handleChange}
              placeholder="Ingresa tu nombre completo" 
              required 
            />
          </div>
          
          <div className="faq-input-group">
            <label htmlFor="question">TU PREGUNTA</label>
            <textarea 
              id="question"
              name="question" 
              value={formData.question}
              onChange={handleChange}
              placeholder="Escribe aquí tu duda en detalle..." 
              rows="5"
              required 
            />
          </div>

          <button type="submit" className="faq-submit-btn">
            ENVIAR POR WHATSAPP
          </button>
        </form>
      </div>
    </div>
  );
};

export default FaqPage;
