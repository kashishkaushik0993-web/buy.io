import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Wishlist = () => {
  const { wishlist } = useContext(ShopContext);

  if (wishlist.length === 0) {
    return (
      <div className="empty-state">
        <Heart size={64} className="text-muted" />
        <h2 className="mt-8">Your wishlist is empty</h2>
        <p className="mb-8">Save items you like here to view them later.</p>
        <Link to="/" className="btn btn-primary">Discover Products</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-8">My Wishlist</h1>
      <div className="product-grid">
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
