import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Heart, Search } from 'lucide-react';
import { ShopContext } from '../context/ShopContext';

export const Navbar = () => {
  const { cartCount, wishlist, searchQuery, setSearchQuery } = useContext(ShopContext);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/?search=' + encodeURIComponent(searchQuery));
    }
  };

  return (
    <nav className="navbar glass">
      <Link to="/" className="nav-brand">
        Buy.io
      </Link>
      
      <form className="nav-search" onSubmit={handleSearch}>
        <Search size={20} className="text-muted" />
        <input 
          type="text" 
          placeholder="Search for premium products..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </form>

      <div className="nav-actions">
        <Link to="/wishlist" className="nav-icon-btn">
          <Heart size={24} />
          {wishlist.length > 0 && (
            <span className="badge">{wishlist.length}</span>
          )}
        </Link>
        <Link to="/cart" className="nav-icon-btn">
          <ShoppingCart size={24} />
          {cartCount > 0 && (
            <span className="badge">{cartCount}</span>
          )}
        </Link>
      </div>
    </nav>
  );
};
