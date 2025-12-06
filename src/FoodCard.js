// src/FoodCard.jsx
import React, { useState } from "react";

export default function FoodCard({ item, onAdd }) {
  const [quantity, setQuantity] = useState(0);
  const [showFull, setShowFull] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if(quantity > 0){
      onAdd(item, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  return (
    <div className="food-card">
      <img src={item.img} alt={item.name} />
      <div className="card-body">
        <h3 className="card-title">{item.name}</h3>
        <p className="card-price">₹{item.price}</p>
        <p className="card-description">
          {showFull ? item.description : `${item.description.slice(0, 50)}...`}
          <span className="read-more" onClick={() => setShowFull(!showFull)}>
            {showFull ? " Show Less" : " Read More"}
          </span>
        </p>
        
        <div className="card-actions">
          <div className="quantity-selector">
            <button onClick={() => setQuantity(q => Math.max(0, q - 1))}>-</button>
            <span>{quantity}</span>
            <button onClick={() => setQuantity(q => q + 1)}>+</button>
          </div>
          <div style={{ position: "relative" }}>
            <button className="add-btn" onClick={handleAdd}>Add to Cart</button>
            {added && <div className="added-popup">Item Added</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
