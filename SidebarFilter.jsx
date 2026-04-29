import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export const SidebarFilter = () => {
  const { products, activeCategory, setActiveCategory } = useContext(ShopContext);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  return (
    <aside className="sidebar">
      <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius)' }}>
        <div className="filter-group">
          <h3 className="filter-title">Categories</h3>
          {categories.map(category => (
            <label key={category} className="filter-option">
              <input 
                type="checkbox" 
                checked={activeCategory === category}
                onChange={() => setActiveCategory(category)}
              />
              <span>{category}</span>
            </label>
          ))}
        </div>
        
        <div className="filter-group">
          <h3 className="filter-title">Price Range</h3>
          <label className="filter-option">
            <input type="checkbox" />
            <span>Under $100</span>
          </label>
          <label className="filter-option">
            <input type="checkbox" />
            <span>$100 - $500</span>
          </label>
          <label className="filter-option">
            <input type="checkbox" />
            <span>Over $500</span>
          </label>
        </div>
      </div>
    </aside>
  );
};
