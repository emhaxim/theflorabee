import ScrollReveal from './ScrollReveal';

const offerings = [
  {
    num: '01',
    name: 'Bridal & Wedding',
    desc: 'Bespoke bridal bouquets and venue arrangements crafted to match your vision, from intimate ceremonies to grand celebrations.',
  },
  {
    num: '02',
    name: 'Everyday Blooms',
    desc: 'Fresh daily arrangements to brighten a home, a desk, or someone\'s day. Available for walk-in and same-day delivery.',
  },
  {
    num: '03',
    name: 'Gift Bouquets',
    desc: 'Thoughtfully wrapped seasonal bouquets for birthdays, anniversaries, and all the moments in between.',
  },
  {
    num: '04',
    name: 'Subscription Boxes',
    desc: 'Weekly or bi-weekly flower deliveries curated by season — a standing appointment with beauty at your door.',
  },
  {
    num: '05',
    name: 'Event Florals',
    desc: 'Centrepieces, arches, and installations for corporate events, baby showers, and private gatherings.',
  },
  {
    num: '06',
    name: 'Dried & Preserved',
    desc: 'Everlasting arrangements using dried pampas, lavender, and preserved blooms — beauty that stays for months.',
  },
];

export default function Offerings() {
  return (
    <section className="section" id="offerings">
      <ScrollReveal>
        <p className="section-label">What we offer</p>
        <h2 className="section-title">
          Every occasion,<br /><em>a bouquet</em> for it.
        </h2>
      </ScrollReveal>
      <ScrollReveal className="offerings-grid">
        {offerings.map((o) => (
          <div key={o.num} className="offering-card">
            <div className="offering-num">{o.num}</div>
            <div className="offering-name">{o.name}</div>
            <p className="offering-desc">{o.desc}</p>
          </div>
        ))}
      </ScrollReveal>
    </section>
  );
}
