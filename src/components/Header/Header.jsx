import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <i className="fab fa-react"></i>
            <h1>React + Webpack Демо</h1>
          </div>
          <p className="subtitle">
            Демонстрационное приложение с кастомной конфигурацией сборки
          </p>
        </div>
      </div>
    </header>
  );
};

export default Header;