'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const { count, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => {
      navRef.current?.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav ref={navRef} id="nav">
      <Link href="#" className="nav-logo" aria-label="The Flora Bee">
        <img
          src="/flora-bee-navbar-logo.svg"
          alt="The Flora Bee"
          width={600}
          height={65}
          style={{ display: 'block' }}
        />
      </Link>
      <ul className="nav-links">
        <li><Link href="#offerings">Collections</Link></li>
        <li><Link href="#shop">Shop</Link></li>
        <li><Link href="#about">About</Link></li>
        <li><Link href="#contact">Contact</Link></li>
      </ul>
      <div className="nav-right">
        <button className="cart-btn" onClick={() => setIsOpen(true)} aria-label="Open cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          {count > 0 && <span className="cart-badge">{count}</span>}
        </button>
        <Link href="#shop" className="nav-cta">Order Now</Link>
      </div>
    </nav>
  );
}
