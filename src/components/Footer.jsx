import React from 'react';
import { Link } from 'react-router-dom';
import { Armchair, Instagram, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer" id="story">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand footer-logo"><span className="brand-mark"><Armchair size={25} /></span><span>woodnest<small>FURNITURE STORE</small></span></Link>
          <p>Furniture for everyday use.</p>
        </div>
        <div><h4>Explore</h4><Link to="/products">Shop all furniture</Link><Link to="/cart">Your cart</Link></div>
        <div><h4>Here to help</h4><a href="mailto:hello@woodnest.example"><Mail size={15} /> hello@woodnest.example</a><span>Mon–Sat, 10am–6pm</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 WoodNest Furniture</span><span>Thank you for visiting WoodNest.</span></div>
    </footer>
  );
}
