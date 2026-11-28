import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400', description: 'Produces oxygen at night, improving air quality.', cost: 15 },
      { name: 'Spider Plant', image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400', description: 'Filters formaldehyde and xylene from the air.', cost: 12 },
      { name: 'Peace Lily', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400', description: 'Removes mold spores and purifies the air.', cost: 18 },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=400', description: 'Calming scent, used in aromatherapy.', cost: 20 },
      { name: 'Jasmine', image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=400', description: 'Sweet fragrance, promotes relaxation.', cost: 18 },
      { name: 'Mint', image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400', description: 'Refreshing aroma, great for teas and cooking.', cost: 10 },
    ],
  },
  {
    category: 'Succulents and Cacti',
    plants: [
      { name: 'Aloe Vera', image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400', description: 'Soothing gel for skin, very easy to care for.', cost: 14 },
      { name: 'Echeveria', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400', description: 'Rosette-shaped succulent, needs little water.', cost: 11 },
      { name: 'Barrel Cactus', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400', description: 'Round, spiny cactus that thrives in full sun.', cost: 16 },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalQuantity = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const isInCart = (name) => cartItems.some((i) => i.name === name);

  return (
    <div>
      <div className="navbar">
        <div>
          <strong>Paradise Nursery</strong>
        </div>
        <div>
          <a onClick={() => setShowCart(false)}>Plants</a>
          <a onClick={() => setShowCart(true)} className="cart-icon">
            🛒
            <span className="cart-count">{totalQuantity}</span>
          </a>
        </div>
      </div>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        plantsArray.map((group) => (
          <div key={group.category}>
            <h2 className="category-title">{group.category}</h2>
            <div className="product-grid">
              {group.plants.map((plant) => (
                <div className="product-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} />
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <p><strong>${plant.cost}</strong></p>
                  <button
                    disabled={isInCart(plant.name)}
                    onClick={() => dispatch(addItem(plant))}
                  >
                    {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductList;
