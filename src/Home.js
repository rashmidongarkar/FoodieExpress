// src/Home.jsx
import React, { useState } from "react";
import FoodCard from "./FoodCard";
import { foodData } from "./data";
import "./App.css";

export default function Home({ addToCart }) {
  const [filter, setFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredItems =
    filter === "All"
      ? foodData
      : foodData.filter(item => item.category === filter);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="page-container">
      <div className="orange-overlay"></div>
      <div className="content-wrapper">

        {/* Category Filter */}
        <div className="filter-buttons">
          {["All", "Breakfast", "Lunch", "Dinner"].map(cat => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => { setFilter(cat); setCurrentPage(1); }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div className="food-grid">
          {currentItems.map(item => (
            <FoodCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>

        {/* Pagination */}
        <div className="pagination-box">
          <button 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(p => p - 1)}
          >
            ◀
          </button>

          {pageNumbers.map(num => (
            <button
              key={num}
              className={`page-number ${currentPage === num ? "active" : ""}`}
              onClick={() => setCurrentPage(num)}
            >
              {num}
            </button>
          ))}

          <button 
            disabled={currentPage === totalPages} 
            onClick={() => setCurrentPage(p => p + 1)}
          >
            ▶
          </button>
        </div>

      </div>
    </div>
  );
}