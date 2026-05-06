const shopLinks = ['Bouquets', 'Bridal', 'Subscriptions', 'Gifts'];
const aboutLinks = ['Our story', 'The studio', 'Sustainability', 'Press'];
const contactLinks = [
  'sophia@floree.com',
  '+92 300 123 4567',
  'Saddar, Rawalpindi',
  'floree.com',
];

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-brand">The Flora Bee</div>
          <p className="footer-tagline">
            Artisan floristry rooted in beauty, crafted for every moment that matters.
          </p>
        </div>
        <div>
          <p className="footer-col-title">Shop</p>
          <ul className="footer-links">
            {shopLinks.map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-col-title">About</p>
          <ul className="footer-links">
            {aboutLinks.map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Contact</p>
          <ul className="footer-links">
            {contactLinks.map((l) => (
              <li key={l}><a href="#">{l}</a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copy">© 2024 The Flora Bee. All rights reserved.</span>
        <div className="footer-social">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}
