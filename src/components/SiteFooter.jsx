import { SITE, NAV, FOOTER } from '../lib/site.js';
import ChatAssistant from './ChatAssistant.jsx';

const SERVICE_LINKS = {
  en: ['Manicures', 'Pedicures', 'Acrylic & Gel-X', 'Dip Powder', 'Nail Art'],
  es: ['Manicuras', 'Pedicuras', 'Acrílico y Gel-X', 'Dip Powder', 'Nail Art']
};

export default function SiteFooter({ lang }) {
  const nav = NAV[lang];
  const f = FOOTER[lang];
  const year = new Date().getFullYear();

  return (
    <>
    <footer className="site-footer">
      <div className="site-footer-grid">
        <div>
          <div className="site-logo" style={{ marginBottom: '14px' }}>
            Golden Nails <span>&amp; Spa</span>
          </div>
          <p className="muted" style={{ fontSize: '14px', lineHeight: 1.7, margin: '0 0 22px', maxWidth: '280px' }}>
            {f.tagline}
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
            <span style={{ color: 'var(--gold)', fontSize: '14px' }}>★ {SITE.rating}</span>
            <span className="muted" style={{ fontSize: '13px' }}>· {SITE.reviewCount} Google Reviews</span>
          </div>
          <div className="social-row">
            <a href="#" className="social-circle" aria-label="Instagram">IG</a>
            <a href="#" className="social-circle" aria-label="Facebook">FB</a>
            <a href="#" className="social-circle" aria-label="Google">G</a>
          </div>
        </div>

        <div>
          <h4>{f.quicklinks}</h4>
          <div className="site-footer-links">
            <a href="./services.html">{nav.services}</a>
            <a href="./gallery.html">{nav.gallery}</a>
            <a href="./blog.html">{nav.blog}</a>
            <a href="./about.html">{nav.about}</a>
            <a href="./contact.html">{nav.contact}</a>
          </div>
        </div>

        <div>
          <h4>{f.services}</h4>
          <div className="site-footer-links">
            {SERVICE_LINKS[lang].map((label) => (
              <a key={label} href="./services.html">{label}</a>
            ))}
          </div>
        </div>

        <div>
          <h4>{f.visit}</h4>
          <p className="muted" style={{ fontSize: '14px', lineHeight: 1.8, margin: '0 0 14px' }}>
            {SITE.address}<br />{SITE.cityStateZip}
          </p>
          <a href={`tel:${SITE.phoneTel}`} style={{ color: 'var(--text)', textDecoration: 'none', fontSize: '15px', fontWeight: 600, display: 'inline-block', marginBottom: '16px' }}>
            {SITE.phoneDisplay}
          </a>
          <p className="muted" style={{ fontSize: '13px', lineHeight: 1.8, margin: '0 0 16px' }}>
            {f.hours[0]}<br />{f.hours[1]}<br />{f.hours[2]}
          </p>
          <a href={SITE.mapDirectionsHref} target="_blank" rel="noreferrer" className="link-gold" style={{ fontSize: '13px' }}>
            {f.directions} →
          </a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="site-footer-bottom-inner">
          <div>© {year} Golden Nails &amp; Spa. {f.rights}</div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <a href="#" className="nav-link" style={{ fontSize: '13px' }}>{f.privacy}</a>
            <a href="#" className="nav-link" style={{ fontSize: '13px' }}>{f.accessibility}</a>
          </div>
        </div>
      </div>
    </footer>
    <ChatAssistant lang={lang} />
    </>
  );
}
