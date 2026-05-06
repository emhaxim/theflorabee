import ScrollReveal from './ScrollReveal';

const testimonials = [
  {
    quote: 'The bridal bouquet was everything I dreamed of. Every bloom was perfect and the arrangement lasted beautifully through the whole day.',
    author: 'Zara Ahmed, Bride',
  },
  {
    quote: 'I ordered a weekly subscription and it has completely transformed my home. The flowers are always fresh, always stunning.',
    author: 'Nadia Khan, Islamabad',
  },
  {
    quote: 'The Flora Bee did the arrangements for our office event — everyone kept asking who the florist was. Absolutely magical work.',
    author: 'Sana Malik, Corporate Client',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials" id="about">
      <ScrollReveal>
        <p className="section-label">Kind words</p>
        <h2 className="section-title">
          Loved by<br /><em>our customers.</em>
        </h2>
      </ScrollReveal>
      <ScrollReveal className="testimonials-inner">
        {testimonials.map((t, i) => (
          <div key={i} className="testimonial">
            <div className="quote-mark">&ldquo;</div>
            <p className="quote-text">{t.quote}</p>
            <p className="quote-author">— {t.author}</p>
          </div>
        ))}
      </ScrollReveal>
    </section>
  );
}
