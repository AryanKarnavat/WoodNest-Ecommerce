import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { money } from '../components/ProductCard';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal } = useCart();
  const delivery = subtotal === 0 || subtotal >= 10000 ? 0 : 299;
  const total = subtotal + delivery;

  if (!cart.length) return <main className="container page-section"><div className="empty-state cart-empty"><span className="empty-icon"><ShoppingBag size={30} /></span><p className="eyebrow">Your cart</p><h1>Your cart is <em>empty.</em></h1><p>Add products to your cart to continue.</p><Link to="/products" className="btn btn-dark">View Products <ArrowRight size={17} /></Link></div></main>;

  return (
    <main className="container page-section">
      <div className="page-intro compact-intro"><p className="eyebrow">SHOPPING CART</p><h1>Your <em>cart.</em></h1><p>{cart.reduce((sum, item) => sum + item.quantity, 0)} item(s) in your cart.</p></div>
      <div className="cart-layout">
        <section className="cart-items">
          {cart.map(item => <article className="cart-item" key={item.id}>
            <Link to={`/products/${item.id}`} className="cart-item-image"><img src={item.image} alt={item.name} /></Link>
            <div className="cart-item-details"><p className="product-category">{item.category}</p><Link to={`/products/${item.id}`} className="product-name">{item.name}</Link><span className="cart-unit-price">{money(item.price)}</span>
              <div className="cart-item-actions"><div className="quantity-control"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} disabled={item.quantity <= 1} aria-label="Decrease quantity"><Minus size={14} /></button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity"><Plus size={14} /></button></div><button className="remove-button" onClick={() => removeFromCart(item.id)}><Trash2 size={14} /> Remove</button></div>
            </div>
            <strong className="cart-line-total">{money(item.price * item.quantity)}</strong>
          </article>)}
          <Link to="/products" className="continue-shopping">← Continue shopping</Link>
        </section>
        <aside className="order-summary">
          <h2>Order summary</h2><div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'Free' : money(delivery)}</span></div>{subtotal > 0 && subtotal < 10000 && <p className="delivery-note">Add {money(10000 - subtotal)} more for free delivery.</p>}<div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div><p className="tax-note">Taxes included where applicable.</p><Link to="/checkout" className="btn btn-dark checkout-button">Proceed to Checkout <ArrowRight size={17} /></Link><p className="cod-note">Cash on Delivery available at checkout.</p>
        </aside>
      </div>
    </main>
  );
}
