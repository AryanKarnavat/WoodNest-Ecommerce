import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function money(amount) {
  return '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount);
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-wrap">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
        <span className="image-arrow"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="product-card-info">
        <div>
          <p className="product-category">{product.category}</p>
          <Link to={`/products/${product.id}`} className="product-name">{product.name}</Link>
          <div className="price-line">
            <span className="price">{money(product.price)}</span>
            {product.oldPrice && <span className="old-price">{money(product.oldPrice)}</span>}
          </div>
        </div>
        <button className="quick-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to cart`}>+</button>
      </div>
    </article>
  );
}
