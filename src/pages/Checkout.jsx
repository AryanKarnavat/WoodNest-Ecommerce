import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { money } from '../components/ProductCard';

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', pincode: '', payment: 'COD' });
  const delivery = subtotal === 0 || subtotal >= 10000 ? 0 : 299;
  const total = subtotal + delivery;

  if (!cart.length) return <main className="container page-section"><div className="empty-state"><h1>Your cart is empty.</h1><p>Add something to your cart before checking out.</p><Link to="/products" className="btn btn-dark">Browse furniture</Link></div></main>;

  const change = event => setForm({ ...form, [event.target.name]: event.target.value });
  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    if (form.address.trim().length < 8) next.address = 'Please enter your complete street address.';
    if (form.city.trim().length < 2) next.city = 'Please enter your city.';
    if (!/^\d{6}$/.test(form.pincode)) next.pincode = 'Enter a valid 6-digit PIN code.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const placeOrder = event => {
    event.preventDefault();
    if (!validate()) return;
    const order = {
      id: 'WN' + Date.now().toString().slice(-8),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      items: cart.map(({ id, name, price, quantity, image }) => ({ id, name, price, quantity, image })),
      shipping: { name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(), address: form.address.trim(), city: form.city.trim(), pincode: form.pincode.trim() },
      payment: 'Cash on Delivery (COD)',
      subtotal, delivery, total
    };
    localStorage.setItem('woodnest-last-order', JSON.stringify(order));
    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  const field = (name, label, placeholder, type = 'text') => (
    <div className={`form-field ${errors[name] ? 'has-error' : ''}`} key={name}>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} placeholder={placeholder} value={form[name]} onChange={change} aria-invalid={!!errors[name]} />
      {errors[name] && <small className="field-error">{errors[name]}</small>}
    </div>
  );

  return (
    <main className="container page-section">
      <Link to="/cart" className="back-link"><ArrowLeft size={16} /> Back to cart</Link>
      <div className="page-intro compact-intro"><p className="eyebrow">CHECKOUT</p><h1>Enter your <em>details.</em></h1><p>Enter your shipping details to place the order.</p></div>
      <form className="checkout-layout" onSubmit={placeOrder} noValidate>
        <section className="checkout-form">
          <div className="form-section-title"><span>01</span><div><h2>Delivery details</h2><p>Enter your delivery address.</p></div></div>
          <div className="form-grid">{field('name', 'Full name', 'Your name')}{field('email', 'Email address', 'you@example.com', 'email')}{field('phone', 'Mobile number', '10-digit mobile number', 'tel')}{field('city', 'City', 'Your city')}{field('pincode', 'PIN code', '6-digit PIN code') }<div className="form-field full-width">{field('address', 'Street address', 'House / flat, street, area')}</div></div>
          <div className="form-section-title payment-title"><span>02</span><div><h2>Payment method</h2><p>Select Cash on Delivery.</p></div></div>
          <label className="payment-option"><input type="radio" name="payment" value="COD" checked={form.payment === 'COD'} onChange={change} /><span className="payment-radio"></span><span className="payment-text"><strong>Cash on Delivery (COD)</strong><small>Pay in cash when your order is delivered.</small></span><CheckCircle2 size={20} /></label>
          <button type="submit" className="btn btn-dark place-order-button">Place Order <ArrowRight size={17} /></button>
          <p className="secure-note">This is a demo store. No real payment will be collected.</p>
        </section>
        <aside className="order-summary checkout-summary"><h2>Your order</h2>{cart.map(item => <div className="checkout-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><small>Qty: {item.quantity}</small></div><span>{money(item.price * item.quantity)}</span></div>)}<div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="summary-row"><span>Delivery</span><span>{delivery === 0 ? 'Free' : money(delivery)}</span></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div></aside>
      </form>
    </main>
  );
}
