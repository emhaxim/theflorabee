import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <p className="hero-eyebrow">Artisan Floristry · Rawalpindi</p>
        <h1 className="hero-title">
          Where<br />
          <span>flowers</span>
          bloom.
        </h1>
        <p className="hero-desc">
          Handcrafted bouquets and arrangements made with seasonal blooms, designed for every moment that deserves beauty.
        </p>
        <div className="hero-actions">
          <Link href="#shop" className="btn-primary">Explore Bouquets</Link>
          <Link href="#about" className="btn-ghost">Our story</Link>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-floral-bg">
          <svg viewBox="0 0 600 700" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="300" cy="200" rx="120" ry="180" fill="#F4C0D1" opacity="0.5" transform="rotate(-20 300 200)" />
            <ellipse cx="380" cy="320" rx="100" ry="160" fill="#ED93B1" opacity="0.35" transform="rotate(15 380 320)" />
            <ellipse cx="200" cy="350" rx="90" ry="150" fill="#F4C0D1" opacity="0.4" transform="rotate(30 200 350)" />
            <path d="M300 680 Q295 500 300 350" stroke="#97C459" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M300 550 Q260 500 230 490" stroke="#97C459" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M300 480 Q340 440 365 430" stroke="#97C459" strokeWidth="2" fill="none" strokeLinecap="round" />
            <ellipse cx="235" cy="490" rx="30" ry="14" fill="#639922" opacity="0.8" transform="rotate(-30 235 490)" />
            <ellipse cx="362" cy="432" rx="28" ry="12" fill="#639922" opacity="0.8" transform="rotate(25 362 432)" />
            <circle cx="300" cy="300" r="40" fill="#993556" />
            <ellipse cx="300" cy="220" rx="35" ry="55" fill="#D4537E" opacity="0.9" />
            <ellipse cx="370" cy="255" rx="35" ry="55" fill="#D4537E" opacity="0.85" transform="rotate(60 370 255)" />
            <ellipse cx="370" cy="345" rx="35" ry="55" fill="#ED93B1" opacity="0.85" transform="rotate(120 370 345)" />
            <ellipse cx="300" cy="380" rx="35" ry="55" fill="#D4537E" opacity="0.9" transform="rotate(180 300 380)" />
            <ellipse cx="230" cy="345" rx="35" ry="55" fill="#ED93B1" opacity="0.85" transform="rotate(240 230 345)" />
            <ellipse cx="230" cy="255" rx="35" ry="55" fill="#D4537E" opacity="0.85" transform="rotate(300 230 255)" />
            <circle cx="300" cy="300" r="25" fill="#4B1528" />
            <circle cx="300" cy="300" r="12" fill="#FAEEDA" />
            <circle cx="160" cy="180" r="18" fill="#993556" opacity="0.7" />
            <ellipse cx="160" cy="148" rx="14" ry="22" fill="#D4537E" opacity="0.8" />
            <ellipse cx="185" cy="163" rx="14" ry="22" fill="#ED93B1" opacity="0.8" transform="rotate(60 185 163)" />
            <ellipse cx="185" cy="197" rx="14" ry="22" fill="#D4537E" opacity="0.7" transform="rotate(120 185 197)" />
            <ellipse cx="160" cy="212" rx="14" ry="22" fill="#ED93B1" opacity="0.8" transform="rotate(180 160 212)" />
            <ellipse cx="135" cy="197" rx="14" ry="22" fill="#D4537E" opacity="0.7" transform="rotate(240 135 197)" />
            <ellipse cx="135" cy="163" rx="14" ry="22" fill="#ED93B1" opacity="0.8" transform="rotate(300 135 163)" />
            <circle cx="160" cy="180" r="8" fill="#4B1528" opacity="0.8" />
            <circle cx="450" cy="150" r="5" fill="#D4537E" opacity="0.5" />
            <circle cx="130" cy="450" r="4" fill="#D4537E" opacity="0.4" />
            <circle cx="480" cy="480" r="6" fill="#993556" opacity="0.3" />
            <circle cx="80" cy="280" r="3" fill="#D4537E" opacity="0.5" />
            <circle cx="520" cy="300" r="4" fill="#F4C0D1" opacity="0.6" />
          </svg>
        </div>
        <div className="hero-badge">
          <div className="hero-badge-inner">Est.<br />2024</div>
        </div>
      </div>
    </section>
  );
}
