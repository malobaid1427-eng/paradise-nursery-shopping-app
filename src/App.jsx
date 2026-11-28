import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  return (
    <div className="app-container">
      <div className={`landing-page ${showProductList ? 'fade-out' : ''}`}>
        <div className="landing-content">
          <h1>Paradise Nursery</h1>
          <p className="tagline">Where Green Meets Serenity</p>
          <button className="get-started-button" onClick={() => setShowProductList(true)}>
            Get Started
          </button>
          <AboutUs />
        </div>
      </div>
      <div className={`product-list-container ${showProductList ? 'visible' : ''}`}>
        {showProductList && <ProductList />}
      </div>
    </div>
  );
}

export default App;
