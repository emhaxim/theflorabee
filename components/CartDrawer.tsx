'use client';

import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function CartDrawer() {
  const router = useRouter();
  const { items, removeItem, updateQty, isOpen, setIsOpen } = useCart();

  const total = items.reduce((sum, i) => {
    const num = parseFloat(i.price.replace(/[^0-9.]/g, ''));
    return sum + num * i.qty;
  }, 0);

  return (
    <>
      {isOpen && <div className="cart-overlay" onClick={() => setIsOpen(false)} />}
      <aside className={`cart-drawer${isOpen ? ' open' : ''}`}>

        <div className="cart-drawer-header">
          <div className="cart-drawer-top">
            <div>
              <h2 className="cart-drawer-title">Your Basket</h2>
              <p className="cart-drawer-subtitle">Review your flowers before checkout.</p>
            </div>
            <button className="cart-drawer-close" onClick={() => setIsOpen(false)} aria-label="Close cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <hr className="cart-drawer-divider" />
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <p>Your basket is empty.</p>
            <p>Add some blooms to get started.</p>
          </div>
        ) : (
          <>
            <ul className="cart-items">
              {items.map(item => (
                <li key={item.id} className="cart-item">
                  <div className="cart-item-img">
                    {item.image
                      ? <img src={item.image} alt={item.name} width={72} height={72} />
                      : <span className="cart-item-img-fallback">🌸</span>
                    }
                  </div>
                  <div className="cart-item-body">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-price">{item.price}</span>
                    <div className="cart-item-actions">
                      <div className="cart-qty">
                        <button className="cart-qty-btn" onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease quantity">−</button>
                        <span className="cart-qty-num">{item.qty}</span>
                        <button className="cart-qty-btn" onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase quantity">+</button>
                      </div>
                      <button className="cart-remove-btn" onClick={() => removeItem(item.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-footer">
              <div className="cart-total">
                <span>Total</span>
                <span>PKR {total.toLocaleString()}</span>
              </div>
              <button className="cart-checkout-btn" onClick={() => { setIsOpen(false); router.push('/checkout'); }}>Checkout</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
