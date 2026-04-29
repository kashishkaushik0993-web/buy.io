import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);

  const isWished = isInWishlist(product.id);

  return (
    <div className="product-card">
      <button 
        className={`product-wishlist-btn ${isWished ? 'active' : ''}`}
        onClick={() => toggleWishlist(product)}
        aria-label={isWished ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart size={20} fill={isWished ? "currentColor" : "none"} />
      </button>
      
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
      </Link>
      
      <div className="product-info">
        <div className="product-category">{product.category}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-title">{product.name}</h3>
        </Link>
        <div className="product-price">${product.price.toFixed(2)}</div>
        
        <button 
          className="btn btn-primary product-add-btn"
          onClick={() => addToCart(product)}
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};
