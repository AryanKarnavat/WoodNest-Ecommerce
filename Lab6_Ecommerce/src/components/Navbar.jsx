import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Armchair, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="announcement">Furniture for your home. <span>Free delivery on orders over ₹10,000</span></div>
      <div className="nav-wrap container">
        <Link to="/" className="brand" aria-label="WoodNest home">
          <span className="brand-mark"><Armchair size={25} strokeWidth={1.7} /></span>
          <span>woodnest<small>FURNITURE STORE</small></span>
        </Link>
        <nav className="main-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop all</NavLink>
          <a href="/#story">Our story</a>
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`Cart, ${itemCount} items`}>
          <ShoppingBag size={21} strokeWidth={1.8} />
          <span className="cart-label">Cart</span>
          <span className="cart-count">{itemCount}</span>
        </Link>
      </div>
    </header>
  );
}
