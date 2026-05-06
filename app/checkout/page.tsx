'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

const CITIES = [
  'Rawalpindi', 'Islamabad', 'Lahore', 'Karachi',
  'Peshawar', 'Quetta', 'Faisalabad', 'Multan',
];

function EmptyBasket() {
  return (
    <div className="co-empty-state">
      <div className="co-empty-icon">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="120" height="120">
          <circle cx="60" cy="60" r="56" fill="#FBEAF0" />
          <ellipse cx="60" cy="46" rx="18" ry="24" fill="#ED93B1" opacity="0.7" />
          <ellipse cx="42" cy="58" rx="18" ry="24" fill="#D4537E" opacity="0.6" transform="rotate(-55 42 58)" />
          <ellipse cx="44" cy="78" rx="18" ry="24" fill="#ED93B1" opacity="0.65" transform="rotate(-110 44 78)" />
          <ellipse cx="60" cy="84" rx="18" ry="24" fill="#D4537E" opacity="0.7" transform="rotate(180 60 84)" />
          <ellipse cx="76" cy="78" rx="18" ry="24" fill="#ED93B1" opacity="0.65" transform="rotate(110 76 78)" />
          <ellipse cx="78" cy="58" rx="18" ry="24" fill="#D4537E" opacity="0.6" transform="rotate(55 78 58)" />
          <circle cx="60" cy="64" r="11" fill="#4B1528" />
          <circle cx="60" cy="64" r="5" fill="#FAEEDA" />
        </svg>
      </div>
      <h2 className="co-empty-title">Your basket is empty</h2>
      <p className="co-empty-desc">
        Looks like you haven&apos;t added any blooms yet.<br />
        Head back to the shop and pick your favourites.
      </p>
      <Link href="/" className="co-empty-cta">Browse flowers</Link>
    </div>
  );
}

function OrderConfirmed({ name }: { name: string }) {
  return (
    <div className="co-empty-state">
      <div className="co-empty-icon">
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="120" height="120">
          <circle cx="60" cy="60" r="56" fill="#f0f9f4" />
          <circle cx="60" cy="60" r="36" fill="#2D5C3F" opacity="0.12" />
          <path d="M40 62l14 14 26-26" stroke="#2D5C3F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h2 className="co-empty-title" style={{ color: '#2D5C3F', fontStyle: 'normal' }}>Order confirmed!</h2>
      <p className="co-empty-desc">
        Thank you, <strong>{name}</strong>. Your order has been received and a confirmation has been sent. We&apos;ll be in touch soon.
      </p>
      <Link href="/" className="co-empty-cta">Back to home</Link>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, removeItem, clearCart } = useCart();

  const [form, setForm] = useState({
    name: '', email: '', address: '', city: '', phone: '', notes: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [confirmedName, setConfirmedName] = useState('');

  const total = items.reduce((sum, i) => {
    const num = parseFloat(i.price.replace(/[^0-9.]/g, ''));
    return sum + num * i.qty;
  }, 0);

  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handlePlace = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ form, items, total }),
      });
      const data = await res.json();
      if (data.success) {
        setConfirmedName(form.name);
        clearCart();
        setStatus('done');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const topbar = (
    <header className="co-topbar">
      <Link href="/" className="co-brand">
        <img src="/flora-bee-navbar-logo.svg" alt="The Flora Bee" height={52} style={{ display: 'block' }} />
      </Link>
      <div className="co-topbar-divider" />
    </header>
  );

  if (status === 'done') return <div className="co-page">{topbar}<OrderConfirmed name={confirmedName} /></div>;
  if (items.length === 0) return <div className="co-page">{topbar}<EmptyBasket /></div>;

  return (
    <div className="co-page">
      {topbar}
      <div className="co-wrapper">
        <div className="co-heading-row">
          <div>
            <p className="co-breadcrumb">Checkout</p>
            <h1 className="co-title">Complete your order</h1>
            <p className="co-subtitle">Review your bouquet selection and enter your details to finalize the order.</p>
          </div>
          <Link href="/" className="co-back-btn">Back to shop</Link>
        </div>

        <div className="co-grid">
          {/* Order Summary */}
          <div className="co-card">
            <h2 className="co-card-title">Order summary</h2>
            <ul className="co-order-list">
              {items.map(item => (
                <li key={item.id} className="co-order-item">
                  <div className="co-order-img">
                    {item.image
                      ? <img src={item.image} alt={item.name} width={64} height={64} />
                      : <span className="co-order-img-fallback">🌸</span>
                    }
                  </div>
                  <div className="co-order-info">
                    <span className="co-order-name">{item.name}</span>
                    <span className="co-order-meta">{item.qty} × {item.price}</span>
                  </div>
                  <button className="co-remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                </li>
              ))}
            </ul>

            <div className="co-order-total">
              <span>Total</span>
              <span>PKR {total.toLocaleString()}</span>
            </div>

            <button className="co-clear-btn" onClick={clearCart}>Clear cart</button>
          </div>

          {/* Delivery + Payment */}
          <div className="co-card">
            <h2 className="co-card-title">Delivery details</h2>
            <form className="co-form" onSubmit={handlePlace}>

              <div className="co-field">
                <label className="co-label">Full name</label>
                <input className="co-input" type="text" placeholder="Alex Rivera" value={form.name} onChange={set('name')} required />
              </div>

              <div className="co-field">
                <label className="co-label">Email address</label>
                <input className="co-input" type="email" placeholder="hello@tulio.com" value={form.email} onChange={set('email')} required />
              </div>

              <div className="co-field">
                <label className="co-label">Delivery address</label>
                <input className="co-input" type="text" placeholder="4485 Thomas Street" value={form.address} onChange={set('address')} required />
              </div>

              <div className="co-field">
                <label className="co-label">City</label>
                <select className="co-input co-select" value={form.city} onChange={set('city')} required>
                  <option value="" disabled>Select a city</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="co-field">
                <label className="co-label">Phone number</label>
                <div className="co-phone-wrap">
                  <span className="co-phone-prefix">🇵🇰 +92</span>
                  <input
                    className="co-input co-phone-input"
                    type="tel"
                    placeholder="3001234567"
                    value={form.phone}
                    onChange={set('phone')}
                    required
                  />
                </div>
              </div>

              <div className="co-field">
                <label className="co-label">Special notes</label>
                <textarea
                  className="co-input co-textarea"
                  placeholder="Leave a note for the florist."
                  value={form.notes}
                  onChange={set('notes')}
                  rows={4}
                />
              </div>

              <div className="co-payment-card">
                <p className="co-payment-title">Payment</p>
                <p className="co-payment-note">
                  Your payment method&apos;s billing address must match the shipping address.{' '}
                  <span className="co-payment-secure">All transactions are secure and encrypted.</span>
                </p>
                <label className="co-cod-option">
                  <input type="radio" name="payment" defaultChecked readOnly />
                  <span className="co-cod-label">Cash on Delivery (COD)</span>
                </label>
                <p className="co-cod-sub">Pay in cash when your order is delivered.</p>
              </div>

              {status === 'error' && (
                <p style={{ color: '#c0392b', fontSize: 13, textAlign: 'center' }}>
                  Something went wrong. Please try again.
                </p>
              )}

              <button type="submit" className="co-place-btn" disabled={status === 'loading'}>
                {status === 'loading' ? 'Placing order…' : 'Place order'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
