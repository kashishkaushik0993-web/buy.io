import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ArrowLeft, ShieldCheck, Truck } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export const ProductPage = () => {
  const { id } = useParams();
  const { products, addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);

  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="empty-state">
        <h2>Product Not Found</h2>
        <Link to="/" className="btn btn-primary mt-8">Return to Shop</Link>
      </div>
    );
  }

  const isWished = isInWishlist(product.id);

  return (
    <div>
      <Link to="/" className="btn mb-8" style={{ padding: 0 }}>
        <ArrowLeft size={20} />
        Back to Products
      </Link>
      
      <div className="flex" style={{ gap: '4rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 400px', backgroundColor: '#fff', borderRadius: 'var(--radius)', padding: '2rem' }}>
          <img 
            src={product.image} 
            alt={product.name} 
            style={{ width: '100%', height: 'auto', objectFit: 'contain', maxHeight: '500px' }} 
          />
        </div>
        
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column' }}>
          <div className="product-category mb-2">{product.category}</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{product.name}</h1>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)', marginBottom: '2rem' }}>
            ${product.price.toFixed(2)}
          </div>
          
          <p className="text-muted" style={{ fontSize: '1.125rem', marginBottom: '2rem', lineHeight: '1.8' }}>
            {product.description}
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
            <button 
              className="btn btn-primary" 
              style={{ flex: 1, padding: '1rem' }}
              onClick={() => addToCart(product)}
            >
              <ShoppingCart size={20} />
              Add to Cart
            </button>
            <button 
              className={`btn ${isWished ? 'btn-outline' : 'glass'}`}
              style={{ padding: '1rem', borderColor: isWished ? 'var(--danger)' : '', color: isWished ? 'var(--danger)' : '' }}
              onClick={() => toggleWishlist(product)}
            >
              <Heart size={20} fill={isWished ? "currentColor" : "none"} />
            </button>
          </div>
          
          <div className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius)' }}>
            <div className="flex items-center mb-4" style={{ gap: '1rem' }}>
              <Truck className="text-muted" />
              <div>
                <strong>Free Delivery</strong>
                <div className="text-muted" style={{ fontSize: '0.875rem' }}>Enter your postal code for Delivery Availability</div>
              </div>
            </div>
            <div className="flex items-center" style={{ gap: '1rem' }}>
              <ShieldCheck className="text-muted" />
              <div>
                <strong>Return Delivery</strong>
                <div className="text-muted" style={{ fontSize: '0.875rem' }}>Free 30 days Delivery Returns. Details</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
