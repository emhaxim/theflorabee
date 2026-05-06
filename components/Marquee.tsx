const items = [
  'Seasonal Bouquets',
  'Wedding Arrangements',
  'Same-Day Delivery',
  'Bespoke Designs',
  'Fresh Daily Blooms',
  'Gift Wrapping',
];

const allItems = [...items, ...items];

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {allItems.map((item, i) => (
          <span key={i} className="marquee-item">
            {item} <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
