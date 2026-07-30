import { useEffect } from 'react';
import { SITE } from '../lib/site.js';

const LINKS = [
  { key: 'home', href: './index.html' },
  { key: 'services', href: './services.html' },
  { key: 'gallery', href: './gallery.html' },
  { key: 'blog', href: './blog.html' },
  { key: 'about', href: './about.html' },
  { key: 'contact', href: './contact.html' }
];

export default function SiteHeader({
  page,
  nav,
  lang,
  toggleLang,
  showLangToggle = true,
  colorMode,
  toggleColorMode,
  mobileMenuOpen,
  toggleMobileMenu,
  showBookButton = true
}) {
  const modeLabel = colorMode === 'dark' ? 'Light' : 'Dark';
  const langLabel = lang === 'es' ? 'EN' : 'ES';

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') toggleMobileMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, toggleMobileMenu]);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="./index.html" className="site-logo">
          Golden Nails <span>&amp; Spa</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className={`nav-link${page === link.key ? ' is-active' : ''}`}
              aria-current={page === link.key ? 'page' : undefined}
            >
              {nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="desktop-actions">
          {showLangToggle ? (
            <button type="button" className="icon-btn" onClick={toggleLang}>
              {langLabel}
            </button>
          ) : null}
          <button type="button" className="icon-btn" onClick={toggleColorMode}>
            {modeLabel}
          </button>
          {showBookButton ? (
            <a href="./book.html" className="btn btn-primary">
              {nav.book}
            </a>
          ) : (
            <a href={`tel:${SITE.phoneTel}`} className="nav-link">
              {SITE.phoneDisplay}
            </a>
          )}
        </div>

        <div className="mobile-nav-toggle">
          {showBookButton ? (
            <a href="./book.html" className="btn btn-primary mobile-header-cta">
              {nav.book}
            </a>
          ) : (
            <a href={`tel:${SITE.phoneTel}`} className="btn btn-primary mobile-header-cta">
              Call
            </a>
          )}
          <button
            type="button"
            className="hamburger"
            onClick={toggleMobileMenu}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <div className="mobile-menu" role="dialog" aria-modal="true">
          <button type="button" className="mobile-menu-close" onClick={toggleMobileMenu} aria-label="Close menu">
            ×
          </button>
          {LINKS.map((link) => (
            <a key={link.key} href={link.href} onClick={toggleMobileMenu}>
              {nav[link.key]}
            </a>
          ))}
          <a href="./book.html" className="btn btn-primary" onClick={toggleMobileMenu} style={{ marginTop: '6px' }}>
            {nav.book}
          </a>
          <a href={`tel:${SITE.phoneTel}`} style={{ color: 'var(--gold)', fontSize: '16px' }}>
            {SITE.phoneDisplay}
          </a>
          <div className="mobile-menu-toggles">
            {showLangToggle ? (
              <button type="button" className="icon-btn" onClick={toggleLang}>
                {langLabel}
              </button>
            ) : null}
            <button type="button" className="icon-btn" onClick={toggleColorMode}>
              {modeLabel}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
