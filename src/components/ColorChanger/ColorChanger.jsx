import React, { useState } from 'react';
import './ColorChanger.css';

const ColorChanger = ({ onColorChange }) => {
  const [clickCount, setClickCount] = useState(0);
  
  const colors = [
    '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2',
    '#7209B7', '#3A86FF', '#FB5607', '#8338EC', '#FF006E'
  ];

  const handleColorClick = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setClickCount(prev => prev + 1);
    onColorChange(randomColor);
  };

  return (
    <div className="color-changer card">
      <h2><i className="fas fa-palette"></i> Изменение цвета фона</h2>
      <div className="color-changer-content">
        <button 
          className="color-button"
          onClick={handleColorClick}
        >
          <i className="fas fa-palette"></i> Нажмите для смены цвета
        </button>
        <div className="counter-display">
          <p>Нажато раз: <span className="counter-value">{clickCount}</span></p>
        </div>
      </div>
    </div>
  );
};

export default ColorChanger;