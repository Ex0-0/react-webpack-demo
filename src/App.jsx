import React, { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import ColorChanger from './components/ColorChanger/ColorChanger';
import ItemList from './components/ItemList/ItemList';

function App() {
  const [backgroundColor, setBackgroundColor] = useState('#f5f7fa');
  const [items, setItems] = useState([
    { id: 1, text: 'Пример элемента 1' },
    { id: 2, text: 'Пример элемента 2' }
  ]);

  const handleColorChange = (color) => {
    setBackgroundColor(color);
  };

  const handleAddItem = (text) => {
    const newItem = {
      id: Date.now(),
      text: text.trim()
    };
    setItems(prevItems => [...prevItems, newItem]);
  };

  const handleRemoveItem = (id) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleClearAll = () => {
    setItems([]);
  };

  return (
    <div className="app" style={{ backgroundColor }}>
      <Header />
      
      <main className="main container">
        <div className="app-content">
          <ColorChanger 
            onColorChange={handleColorChange}
          />
          
          <ItemList
            items={items}
            onAddItem={handleAddItem}
            onRemoveItem={handleRemoveItem}
            onClearAll={handleClearAll}
          />
        </div>
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>© 2024 React Webpack Demo</p>
        </div>
      </footer>
    </div>
  );
}

export default App;