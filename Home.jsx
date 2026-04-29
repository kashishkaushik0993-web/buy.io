import React, { useContext, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { SidebarFilter } from '../components/SidebarFilter';
import { ProductCard } from '../components/ProductCard';

export const Home = () => {
  const { products, activeCategory, searchQuery } = useContext(ShopContext);
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('search') || searchQuery;

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(query.toLowerCase()) || 
                            product.description.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, query]);

  return (
    <div className="home-layout">
      <SidebarFilter />
      <div className="main-content" style={{ padding: 0 }}>
        <div style={{ marginBottom: '2rem' }}>
          <h1>Premium Gadgets</h1>
          <p className="text-muted">Discover our hand-picked collection of high-end electronics.</p>
        </div>
        
        {filteredProducts.length === 0 ? (
          <div className="empty-state glass">
            <h3>No products found</h3>
            <p>Try adjusting your filters or search query.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
