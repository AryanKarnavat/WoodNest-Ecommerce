import React from 'react';
import { ArrowDownRight, ArrowRight, Leaf, PackageCheck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import ProductCard from '../components/ProductCard';

const categories = [
  { name: 'Sofas', text: 'Settle into comfort', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80' },
  { name: 'Chairs', text: 'Find your favourite seat', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tables', text: 'Gather around good things', image: 'https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=800&q=80' }
];

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> WOODNEST FURNITURE</p>
          <h1>Furniture for<br /><em>your home.</em></h1>
          <p className="hero-description">Explore our collection of furniture for your living room, bedroom and dining area.</p>
          <div className="hero-actions"><Link to="/products" className="btn btn-dark">View Products <ArrowRight size={17} /></Link><a href="#categories" className="text-link">Browse Categories <ArrowDownRight size={17} /></a></div>
          <div className="hero-note"><span className="note-line"></span><span>Simple designs for everyday use.</span></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=90" alt="Warm neutral living room with natural wood furniture" />
          <div className="hero-caption"><span>WOODNEST COLLECTION</span><strong>Furniture Collection</strong></div>
          <div className="round-stamp">WOODNEST</div>
        </div>
      </section>

      <section className="benefits container">
        <div><Leaf size={21} /><span><strong>Good materials</strong><small>Selected for daily use</small></span></div>
        <div><PackageCheck size={21} /><span><strong>Safe delivery</strong><small>Delivered to your home</small></span></div>
        <div><ShieldCheck size={21} /><span><strong>Easy shopping</strong><small>Simple checkout process</small></span></div>
      </section>

      <section className="section container" id="categories">
        <div className="section-heading"><div><p className="eyebrow">Browse Categories</p><h2>Shop by <em>category.</em></h2></div><Link className="text-link" to="/products">View all furniture <ArrowRight size={17} /></Link></div>
        <div className="category-grid">
          {categories.map(cat => <Link to={`/products?category=${cat.name}`} className="category-card" key={cat.name}>
            <img src={cat.image} alt={`${cat.name} furniture`} loading="lazy" /><div className="category-overlay"><span>{cat.text}</span><h3>{cat.name}</h3><span className="category-arrow"><ArrowRight size={18} /></span></div>
          </Link>)}
        </div>
      </section>

      <section className="section featured-section">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow">FEATURED PRODUCTS</p><h2>Popular <em>products.</em></h2></div><Link className="text-link" to="/products">Shop the collection <ArrowRight size={17} /></Link></div>
          <div className="product-grid">{products.slice(0, 4).map(product => <ProductCard key={product.id} product={product} />)}</div>
        </div>
      </section>

      <section className="story-band container">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1100&q=85" alt="Calm living space with natural textures" loading="lazy" /></div>
        <div className="story-copy"><p className="eyebrow">ABOUT WOODNEST</p><h2>Furniture for<br /><em>everyday use.</em></h2><p>WoodNest is a furniture store project. It includes different furniture products with details, prices and a shopping cart.</p><Link to="/products" className="btn btn-outline">Get to know the collection <ArrowRight size={17} /></Link></div>
      </section>
    </>
  );
}
