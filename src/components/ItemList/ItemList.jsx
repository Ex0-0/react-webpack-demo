import React, { useState } from 'react';
import './ItemList.css';

const ItemList = ({ items, onAddItem, onRemoveItem, onClearAll }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddItem(inputValue);
      setInputValue('');
    }
  };

  const handleClear = () => {
    if (items.length > 0) {
      if (window.confirm('Очистить весь список?')) {
        onClearAll();
      }
    }
  };

  return (
    <div className="item-list card">
      <h2><i className="fas fa-list"></i> Управление списком элементов</h2>
      
      <form className="item-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="itemInput">
            <i className="fas fa-edit"></i> Введите текст:
          </label>
          <input
            id="itemInput"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Введите текст..."
          />
        </div>
        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!inputValue.trim()}
          >
            <i className="fas fa-plus"></i> Добавить
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClear}
            disabled={items.length === 0}
          >
            <i className="fas fa-trash"></i> Очистить все
          </button>
        </div>
      </form>

      <div className="list-stats">
        <p>Всего элементов: <span className="stat-value">{items.length}</span></p>
      </div>

      <div className="list-container">
        <h3>Список элементов:</h3>
        {items.length === 0 ? (
          <div className="empty-state">
            <p>Список пуст</p>
          </div>
        ) : (
          <ul className="items">
            {items.map((item) => (
              <li key={item.id} className="list-item">
                <span className="item-text">{item.text}</span>
                <button
                  className="delete-btn"
                  onClick={() => onRemoveItem(item.id)}
                >
                  <i className="fas fa-times"></i>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ItemList;