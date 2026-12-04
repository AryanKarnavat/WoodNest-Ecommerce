import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import { Check, PackageCheck } from 'lucide-react';
import { money } from '../components/ProductCard';

export default function OrderConfirmation() {
  const location = useLocation();
  let order = location.state?.order;
  if (!order) {
    try { order = JSON.parse(localStorage.getItem('woodnest-last-order') || 'null'); } catch { order = null; }
  }
  if (!order) return <Navigate to="/products" replace />;

  return (
    <main className="container page-section confirmation-page">
      <div className="confirmation-hero"><div className="success-icon"><Check size={31} /></div><p className="eyebrow">ORDER CONFIRMED</p><h1>Thank you for<br /><em>shopping with WoodNest.</em></h1><p>Your order has been placed successfully. Here is your order summary.</p><div className="order-number">ORDER NUMBER <strong>#{order.id}</strong></div></div>
      <div className="confirmation-layout">
        <section className="confirmation-card"><div className="card-heading"><PackageCheck size={21} /><h2>Order details</h2></div>{order.items.map(item => <div className="checkout-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><small>Quantity: {item.quantity}</small></div><span>{money(item.price * item.quantity)}</span></div>)}<div className="summary-row"><span>Subtotal</span><span>{money(order.subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{order.delivery === 0 ? 'Free' : money(order.delivery)}</span></div><div className="summary-total"><span>Total due on delivery</span><strong>{money(order.total)}</strong></div><div className="cod-banner"><Check size={17} /><span><strong>Cash on Delivery</strong><small>Pay the amount when your order is delivered.</small></span></div></section>
        <section className="confirmation-card address-card"><div className="card-heading"><h2>Delivering to</h2></div><strong>{order.shipping.name}</strong><p>{order.shipping.address}<br />{order.shipping.city} — {order.shipping.pincode}</p><p>{order.shipping.phone}<br />{order.shipping.email}</p><div className="delivery-estimate"><span>ORDER PLACED</span><strong>{order.date}</strong><small>This is a sample order confirmation for the college project.</small></div></section>
      </div>
      <div className="confirmation-actions"><Link to="/products" className="btn btn-dark">Continue shopping</Link><Link to="/" className="text-link">Back to home</Link></div>
    </main>
  );
}
