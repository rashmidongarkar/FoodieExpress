// src/FoodGrid.jsx
import React from "react";

export default function FoodGrid({ items, onAdd }) {
  return (
    <div className="food-grid">
      {items.map((item) => (
        <div className="food-card" key={item.id}>
          <img src={item.img} alt={item.name} />
          <div className="card-body">
            <h3 className="card-title">{item.name}</h3>
            <p className="card-price">₹{item.price}</p>
            <button className="card-btn" onClick={() => onAdd(item)}>
              Add to Cart
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
