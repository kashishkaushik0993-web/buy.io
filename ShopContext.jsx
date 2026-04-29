import React, { createContext, useState, useEffect } from 'react';

export const ShopContext = createContext();

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Quantum X Pro Laptop',
    price: 1899.99,
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'The ultimate professional laptop featuring a 14-core processor, 32GB RAM, and a stunning 4K OLED display.'
  },
  {
    id: 2,
    name: 'SonicWave Noise-Cancelling Headphones',
    price: 349.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Industry-leading noise cancellation with high-fidelity audio and up to 30 hours of battery life.'
  },
  {
    id: 3,
    name: 'Titan Smartwatch Series 7',
    price: 399.99,
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Advanced health monitoring, always-on display, and cellular connectivity built into a sleek titanium case.'
  },
  {
    id: 4,
    name: 'Nexus Tablet Pro 11"',
    price: 799.99,
    category: 'Laptops', /* Let's group tablets with laptops or add Tablets category */
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'A versatile tablet that can replace your laptop. Features the M-series chip and dual cameras.'
  },
  {
    id: 5,
    name: 'AeroBuds True Wireless',
    price: 199.99,
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Compact, comfortable, and crystal clear. The AeroBuds deliver premium sound in a tiny package.'
  },
  {
    id: 6,
    name: 'ErgoTech Wireless Mouse',
    price: 89.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Designed for all-day comfort with customizable buttons and ultra-precise tracking.'
  },
  {
    id: 7,
    name: 'MechPro Mechanical Keyboard',
    price: 149.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Tactile switches, RGB backlighting, and a premium aluminum frame for the ultimate typing experience.'
  },
  {
    id: 8,
    name: 'Pulse Fitness Tracker',
    price: 129.99,
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    description: 'Track your workouts, sleep, and heart rate with incredible accuracy.'
  }
];

export const ShopProvider = ({ children }) => {
  const [products] = useState(MOCK_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  // Load from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('buyio_cart');
    const savedWishlist = localStorage.getItem('buyio_wishlist');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('buyio_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('buyio_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(prev => prev.map(item => 
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

  const value = {
    products,
    cart,
    wishlist,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    cartTotal,
    cartCount
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};
