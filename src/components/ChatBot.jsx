import { useState, useRef, useEffect } from 'react';
import { getBotResponse } from '../data/chatbotLogic';
import { useCurrency } from '../context/currencyHelpers';
import './ChatBot.css';

const MAX_MESSAGES = 50;

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: '¡Hola! Soy el asistente de Lec House ✦. ¿Tienes alguna duda sobre la ropa, envíos o precios?', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);
  const timersRef = useRef(new Set());
  const { formatPrice } = useCurrency();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach(id => clearTimeout(id));
      activeTimers.clear();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSend = () => {
    const trimmed = inputValue.trim().slice(0, 300);
    if (!trimmed) return;

    const userMsg = { text: trimmed, sender: 'user' };
    setMessages(prev => [...prev, userMsg].slice(-MAX_MESSAGES));
    setInputValue('');

    const timerId = setTimeout(() => {
      timersRef.current.delete(timerId);
      const botReply = getBotResponse(userMsg.text, formatPrice);
      setMessages(prev => [...prev, { text: botReply, sender: 'bot' }].slice(-MAX_MESSAGES));
    }, 500);
    timersRef.current.add(timerId);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window" role="dialog" aria-label="Asistente Lec House">
          <div className="chatbot-header">
            <h3 className="chatbot-title notranslate" translate="no">LEC HOUSE BOT</h3>
            <button type="button" className="chatbot-close" aria-label="Cerrar chat" onClick={() => setIsOpen(false)}>×</button>
          </div>

          <div className="chatbot-messages" aria-live="polite">
            {messages.map((msg, index) => (
              <div key={index} className={`chat-bubble ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <input
              type="text"
              className="chatbot-input"
              aria-label="Escribe tu mensaje"
              placeholder="Escribe tu mensaje..."
              maxLength={300}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button type="button" className="chatbot-send" onClick={handleSend}>ENVIAR</button>
          </div>
        </div>
      )}

      {!isOpen && (
        <button type="button" className="chatbot-toggle-btn" aria-label="Abrir asistente de ayuda" onClick={() => setIsOpen(true)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        </button>
      )}
    </div>
  );
};

export default ChatBot;
