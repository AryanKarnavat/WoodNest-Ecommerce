import React from 'react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, Truck } from 'lucide-react';
import products from '../data/products';
import { useCart } from '../context/CartContext';
import { money } from '../components/ProductCard';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
  const { productId } = useParams();
  const product = products.find(item => item.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  if (!product) return <main className="container page-section"><div className="empty-state"><h1>We couldn't find that piece.</h1><p>The product may have moved or is no longer available.</p><Link className="btn btn-dark" to="/products">Back to shop</Link></div></main>;

  const related = products.filter(item => item.category === product.category && item.id !== product.id).slice(0, 3);
  const handleAdd = () => { addToCart(product, quantity); setAdded(true); window.setTimeout(() => setAdded(false), 2200); };

  return (
    <main className="container page-section">
      <Link to="/products" className="back-link"><ArrowLeft size={16} /> Back to collection</Link>
      <div className="detail-layout">
        <div className="detail-image"><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category} / WOODNEST COLLECTION</p>
          <h1>{product.name}</h1>
          <div className="detail-price">{money(product.price)} {product.oldPrice && <del>{money(product.oldPrice)}</del>}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-specs"><div><span>Material</span><strong>{product.material}</strong></div><div><span>Dimensions</span><strong>{product.dimensions}</strong></div></div>
          <div className="purchase-row"><div className="quantity-control"><button onClick={() => setQuantity(q => Math.max(1, q - 1))} aria-label="Decrease quantity"><Minus size={15} /></button><span>{quantity}</span><button onClick={() => setQuantity(q => q + 1)} aria-label="Increase quantity"><Plus size={15} /></button></div><button className="btn btn-dark add-detail" onClick={handleAdd}>{added ? <><Check size={17} /> Added to cart</> : 'Add to cart — ' + money(product.price * quantity)}</button></div>
          <div className="detail-promises"><span><Truck size={17} /> Carefully delivered to your door</span><span><ShieldCheck size={17} /> Secure checkout with COD option</span></div>
        </div>
      </div>
      {related.length > 0 && <section className="section related-section"><div className="section-heading"><div><p className="eyebrow">You may also like</p><h2>More to <em>love.</em></h2></div></div><div className="product-grid">{related.map(item => <ProductCard key={item.id} product={item} />)}</div></section>}
    </main>
  );
}
