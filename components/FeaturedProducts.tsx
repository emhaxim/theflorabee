'use client';

import ScrollReveal from './ScrollReveal';
import { useCart } from '@/context/CartContext';

function GardenRoseSvg() {
  return (
    <svg viewBox="0 0 300 280" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="150" cy="90" rx="55" ry="75" fill="#D4537E" opacity="0.85" />
      <ellipse cx="210" cy="118" rx="50" ry="72" fill="#ED93B1" opacity="0.8" transform="rotate(55 210 118)" />
      <ellipse cx="205" cy="190" rx="50" ry="72" fill="#D4537E" opacity="0.8" transform="rotate(110 205 190)" />
      <ellipse cx="150" cy="218" rx="55" ry="72" fill="#ED93B1" opacity="0.85" transform="rotate(180 150 218)" />
      <ellipse cx="95" cy="190" rx="50" ry="72" fill="#D4537E" opacity="0.8" transform="rotate(250 95 190)" />
      <ellipse cx="90" cy="118" rx="50" ry="72" fill="#ED93B1" opacity="0.8" transform="rotate(305 90 118)" />
      <circle cx="150" cy="154" r="35" fill="#4B1528" />
      <circle cx="150" cy="154" r="16" fill="#FAEEDA" />
      <path d="M150 280 Q148 220 150 154" stroke="#3B6D11" strokeWidth="3" fill="none" />
      <ellipse cx="120" cy="230" rx="22" ry="10" fill="#639922" transform="rotate(-25 120 230)" />
    </svg>
  );
}

function BlushPeoniesSvg() {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="22" fill="#993556" />
      <ellipse cx="60" cy="28" rx="20" ry="28" fill="#D4537E" opacity="0.9" />
      <ellipse cx="87" cy="44" rx="20" ry="28" fill="#F4C0D1" opacity="0.85" transform="rotate(60 87 44)" />
      <ellipse cx="87" cy="76" rx="20" ry="28" fill="#D4537E" opacity="0.8" transform="rotate(120 87 76)" />
      <ellipse cx="60" cy="92" rx="20" ry="28" fill="#F4C0D1" opacity="0.9" transform="rotate(180 60 92)" />
      <ellipse cx="33" cy="76" rx="20" ry="28" fill="#D4537E" opacity="0.8" transform="rotate(240 33 76)" />
      <ellipse cx="33" cy="44" rx="20" ry="28" fill="#F4C0D1" opacity="0.85" transform="rotate(300 33 44)" />
      <circle cx="60" cy="60" r="10" fill="#FAEEDA" />
    </svg>
  );
}

function SunflowerSvg() {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="60" cy="35" rx="18" ry="28" fill="#EF9F27" opacity="0.9" />
      <ellipse cx="82" cy="48" rx="18" ry="28" fill="#BA7517" opacity="0.8" transform="rotate(55 82 48)" />
      <ellipse cx="82" cy="72" rx="18" ry="28" fill="#EF9F27" opacity="0.85" transform="rotate(110 82 72)" />
      <ellipse cx="60" cy="85" rx="18" ry="28" fill="#BA7517" opacity="0.9" transform="rotate(180 60 85)" />
      <ellipse cx="38" cy="72" rx="18" ry="28" fill="#EF9F27" opacity="0.85" transform="rotate(250 38 72)" />
      <ellipse cx="38" cy="48" rx="18" ry="28" fill="#BA7517" opacity="0.8" transform="rotate(305 38 48)" />
      <circle cx="60" cy="60" r="16" fill="#633806" />
      <circle cx="60" cy="60" r="7" fill="#FAEEDA" />
    </svg>
  );
}

function LavenderSvg() {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="40" cy="55" rx="14" ry="22" fill="#AFA9EC" opacity="0.9" transform="rotate(-20 40 55)" />
      <ellipse cx="60" cy="40" rx="14" ry="22" fill="#7F77DD" opacity="0.85" />
      <ellipse cx="80" cy="55" rx="14" ry="22" fill="#AFA9EC" opacity="0.9" transform="rotate(20 80 55)" />
      <ellipse cx="75" cy="75" rx="14" ry="22" fill="#7F77DD" opacity="0.8" transform="rotate(45 75 75)" />
      <ellipse cx="45" cy="75" rx="14" ry="22" fill="#AFA9EC" opacity="0.85" transform="rotate(-45 45 75)" />
      <circle cx="60" cy="62" r="14" fill="#534AB7" />
      <circle cx="60" cy="62" r="6" fill="#EEEDFE" />
      <path d="M60 110 Q58 88 60 62" stroke="#3B6D11" strokeWidth="2.5" fill="none" />
    </svg>
  );
}

const products = [
  { id: 'garden-rose', name: 'Garden Rose Bouquet', price: 'From PKR 2,800', svg: <GardenRoseSvg />, large: true },
  { id: 'blush-peonies', name: 'Blush Peonies', price: 'From PKR 1,900', svg: <BlushPeoniesSvg />, large: false },
  { id: 'sunflower-wrap', name: 'Sunflower Wrap', price: 'From PKR 1,200', svg: <SunflowerSvg />, large: false },
  { id: 'lavender-dreams', name: 'Lavender Dreams', price: 'From PKR 1,500', svg: <LavenderSvg />, large: false },
];

export default function FeaturedProducts() {
  const { addItem } = useCart();

  return (
    <section className="featured" id="shop">
      <ScrollReveal>
        <p className="section-label">In bloom now</p>
        <h2 className="section-title">
          This season&apos;s<br /><em>favourites.</em>
        </h2>
      </ScrollReveal>
      <ScrollReveal className="featured-grid">
        {products.map(p => (
          <div key={p.id} className={`product-card${p.large ? ' large' : ''}`}>
            <div className={`product-visual${p.large ? ' large' : ''}`}>
              {p.svg}
            </div>
            <div className="product-name">{p.name}</div>
            <div className="product-price">{p.price}</div>
            <button
              className="btn-add-cart"
              onClick={() => addItem({ id: p.id, name: p.name, price: p.price })}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </ScrollReveal>
    </section>
  );
}
