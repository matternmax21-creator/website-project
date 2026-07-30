import { useMemo, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import PhotoPlaceholder from '../components/PhotoPlaceholder.jsx';
import { usePrefs } from '../lib/prefs.js';
import { NAV } from '../lib/site.js';

const WORK = [
  { id: 1, cat: 'acrylic', tall: true, en: 'Almond Nude Set', es: 'Set Nude Almendra', tagEn: 'ACRYLIC', tagEs: 'ACRÍLICO', descEn: 'A soft nude acrylic full set, shaped almond with a structured apex for strength.', descEs: 'Set completo de acrílico nude, forma almendra con ápice estructurado.', metaEn: 'Acrylic full set · 75 min · from $55', metaEs: 'Set de acrílico · 75 min · desde $55' },
  { id: 2, cat: 'art', tall: false, en: 'Chrome Accent Tips', es: 'Puntas Cromo', tagEn: 'NAIL ART', tagEs: 'NAIL ART', descEn: 'Mirror chrome powder buffed over two accent nails, sealed under a glossy top coat.', descEs: 'Polvo cromo espejo en dos uñas de acento, sellado con top coat brillante.', metaEn: 'Add-on · 10 min · +$10', metaEs: 'Extra · 10 min · +$10' },
  { id: 3, cat: 'gelx', tall: true, en: 'Long Gel-X Coffin', es: 'Gel-X Coffin Largo', tagEn: 'GEL-X', tagEs: 'GEL-X', descEn: 'Soft-gel extensions in a coffin shape — lightweight, flexible, and easy to remove.', descEs: 'Extensiones de gel suave en forma coffin — ligeras y fáciles de remover.', metaEn: 'Gel-X extensions · 75 min · from $60', metaEs: 'Extensiones Gel-X · 75 min · desde $60' },
  { id: 4, cat: 'dip', tall: false, en: 'Ombré Fade', es: 'Degradado Ombré', tagEn: 'DIP / SNS', tagEs: 'DIP / SNS', descEn: 'Two dip powders blended wet-into-wet for a seamless gradient with no visible line.', descEs: 'Dos polvos dip mezclados en húmedo para un degradado sin línea visible.', metaEn: 'Dip powder · 60 min · from $45', metaEs: 'Dip powder · 60 min · desde $45' },
  { id: 5, cat: 'pedicure', tall: false, en: 'Hot Stone Pedicure', es: 'Pedicura con Piedras', tagEn: 'PEDICURE', tagEs: 'PEDICURA', descEn: 'Callus treatment, sugar scrub, hot stone massage, and a polish of your choice.', descEs: 'Tratamiento de callos, exfoliación, masaje con piedras y esmalte a elección.', metaEn: 'Deluxe pedicure · 60 min · from $55', metaEs: 'Pedicura deluxe · 60 min · desde $55' },
  { id: 6, cat: 'art', tall: true, en: 'Hand-Painted Florals', es: 'Florales a Mano', tagEn: 'NAIL ART', tagEs: 'NAIL ART', descEn: 'Freehand petals painted one nail at a time — bring a reference photo and we will match it.', descEs: 'Pétalos pintados a mano alzada — trae tu foto de referencia y la igualamos.', metaEn: 'Add-on · 15 min · +$15', metaEs: 'Extra · 15 min · +$15' },
  { id: 7, cat: 'acrylic', tall: false, en: 'Classic French', es: 'Francesa Clásica', tagEn: 'ACRYLIC', tagEs: 'ACRÍLICO', descEn: 'Crisp hand-drawn smile lines on a short square set — the request we get most.', descEs: 'Líneas francesas dibujadas a mano en set corto cuadrado — nuestro más pedido.', metaEn: 'Full set + French · 85 min · from $63', metaEs: 'Set completo + francesa · 85 min · desde $63' },
  { id: 8, cat: 'gelx', tall: false, en: 'Milky White Short', es: 'Blanco Lechoso Corto', tagEn: 'GEL-X', tagEs: 'GEL-X', descEn: 'Sheer milky gel over short gel-x tips — office-friendly and grows out gracefully.', descEs: 'Gel lechoso translúcido sobre gel-x corto — discreto y crece con elegancia.', metaEn: 'Gel-X extensions · 75 min · from $60', metaEs: 'Extensiones Gel-X · 75 min · desde $60' },
  { id: 9, cat: 'pedicure', tall: true, en: 'Deep Red Spa Pedi', es: 'Pedicura Rojo Intenso', tagEn: 'PEDICURE', tagEs: 'PEDICURA', descEn: 'Soak, scrub, and a rich cream lacquer — the sandal-season standard.', descEs: 'Remojo, exfoliación y laca cremosa intensa — el clásico de temporada.', metaEn: 'Spa pedicure · 45 min · from $40', metaEs: 'Pedicura spa · 45 min · desde $40' },
  { id: 10, cat: 'dip', tall: false, en: 'Glitter Root Fade', es: 'Degradado con Glitter', tagEn: 'DIP / SNS', tagEs: 'DIP / SNS', descEn: 'Glitter packed at the cuticle and faded outward — hides regrowth for weeks.', descEs: 'Glitter concentrado en la cutícula y difuminado — disimula el crecimiento.', metaEn: 'Dip powder · 60 min · from $45', metaEs: 'Dip powder · 60 min · desde $45' },
  { id: 11, cat: 'art', tall: false, en: 'Gold Foil Marble', es: 'Mármol con Foil Dorado', tagEn: 'NAIL ART', tagEs: 'NAIL ART', descEn: 'Smoked marble base with torn gold foil pressed in before the top coat cures.', descEs: 'Base marmoleada con foil dorado aplicado antes del sellado.', metaEn: 'Add-on · 15 min · +$15', metaEs: 'Extra · 15 min · +$15' },
  { id: 12, cat: 'acrylic', tall: true, en: 'Stiletto Jet Black', es: 'Stiletto Negro', tagEn: 'ACRYLIC', tagEs: 'ACRÍLICO', descEn: 'Sharp stiletto shape in a dense black — reinforced at the stress point.', descEs: 'Forma stiletto afilada en negro denso — reforzada en el punto de presión.', metaEn: 'Acrylic full set · 90 min · from $65', metaEs: 'Set de acrílico · 90 min · desde $65' }
];

const CATEGORIES = [
  { key: 'all', en: 'All Work', es: 'Todo' },
  { key: 'acrylic', en: 'Acrylic', es: 'Acrílico' },
  { key: 'gelx', en: 'Gel-X', es: 'Gel-X' },
  { key: 'dip', en: 'Dip / SNS', es: 'Dip / SNS' },
  { key: 'pedicure', en: 'Pedicures', es: 'Pedicuras' },
  { key: 'art', en: 'Nail Art', es: 'Nail Art' }
];

const T = {
  en: {
    eyebrow: 'Recent Work', title: 'Sets We Are Proud Of',
    sub: 'Everything here was done in our chair on Southern Ave. Find a look you love, tap it, and bring the reference in — matching your inspiration photo is what we do best.',
    showing: 'Showing', of: 'of', pieces: 'sets', book_this: 'Book This Look',
    cta_title: 'Found the one?', cta_sub: 'Save the photo, book your time, and we will recreate it — shape, length, and finish included.', cta_btn: 'Book Your Appointment',
    n1t: 'Matched to your photo', n1d: 'Bring a screenshot and we shape, size, and color-match it in the chair — no guesswork.',
    n2t: 'Weeks of wear', n2d: 'Structured apex and proper prep is why most clients get three-plus weeks before a fill.',
    n3t: 'Sanitized every time', n3d: 'Files and buffers are single-use. Metal tools are autoclave-sterilized between every guest.'
  },
  es: {
    eyebrow: 'Trabajos Recientes', title: 'Sets De Los Que Estamos Orgullosas',
    sub: 'Todo esto se hizo en nuestra silla en Southern Ave. Encuentra un estilo que te guste, tócalo y trae la referencia — igualar tu foto es lo que mejor hacemos.',
    showing: 'Mostrando', of: 'de', pieces: 'sets', book_this: 'Reservar Este Estilo',
    cta_title: '¿Ya encontraste el tuyo?', cta_sub: 'Guarda la foto, reserva tu hora y lo recreamos — forma, largo y acabado incluidos.', cta_btn: 'Reserva Tu Cita',
    n1t: 'Igual a tu foto', n1d: 'Trae una captura y la igualamos en forma, largo y color — sin adivinar.',
    n2t: 'Semanas de duración', n2d: 'El ápice estructurado y la buena preparación dan más de tres semanas antes del relleno.',
    n3t: 'Higiene en cada visita', n3d: 'Limas y pulidores son de un solo uso. El metal se esteriliza en autoclave entre cada cliente.'
  }
};

export default function Gallery() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const es = lang === 'es';
  const t = T[lang];
  const nav = NAV[lang];

  const [filter, setFilter] = useState('all');
  const [activeId, setActiveId] = useState(null);

  const filtered = useMemo(() => (filter === 'all' ? WORK : WORK.filter((w) => w.cat === filter)), [filter]);
  const active = WORK.find((w) => w.id === activeId);

  const closeLightbox = () => setActiveId(null);

  return (
    <>
      <SiteHeader
        page="gallery"
        nav={nav}
        lang={lang}
        toggleLang={prefs.toggleLang}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section className="container" style={{ padding: '64px 64px 36px', maxWidth: '900px', textAlign: 'center' }}>
          <div className="eyebrow">✦ {t.eyebrow}</div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,6vw,52px)', margin: '0 0 14px', fontWeight: 600, lineHeight: 1.08 }}>{t.title}</h1>
          <p className="muted" style={{ fontSize: '16px', margin: 0, lineHeight: 1.7 }}>{t.sub}</p>
        </section>

        <section className="container" style={{ padding: '0 64px 20px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '14px' }}>
            {CATEGORIES.map((c) => (
              <button key={c.key} type="button" className={`chip${filter === c.key ? ' is-active' : ''}`} onClick={() => setFilter(c.key)}>
                {es ? c.es : c.en}
              </button>
            ))}
          </div>
          <div className="muted" style={{ textAlign: 'center', fontSize: '13px', marginBottom: '34px' }}>
            {t.showing} {filtered.length} {t.of} {WORK.length} {t.pieces}
          </div>
          <div style={{ columns: '4 260px', columnGap: '16px' }}>
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className="card card-hover-sm"
                style={{ display: 'block', width: '100%', breakInside: 'avoid', marginBottom: '16px', padding: 0, textAlign: 'left', overflow: 'hidden', cursor: 'pointer', color: 'var(--text)' }}
              >
                <div style={{ aspectRatio: item.tall ? '3/4' : '1', background: 'var(--bg-panel-2)' }}>
                  <PhotoPlaceholder label={(es ? item.es : item.en).toLowerCase()} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px', padding: '14px 16px' }}>
                  <span style={{ fontFamily: 'var(--serif)', fontSize: '17px', fontWeight: 600 }}>{es ? item.es : item.en}</span>
                  <span style={{ color: 'var(--gold)', fontSize: '12px', letterSpacing: '0.5px' }}>{es ? item.tagEs : item.tagEn}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {active ? (
          <div
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'oklch(0.12 0.02 50 / 0.88)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px', animation: 'popIn 0.25s ease' }}
          >
            <div onClick={(e) => e.stopPropagation()} className="card" style={{ maxWidth: '760px', width: '100%', overflow: 'hidden', position: 'relative' }}>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close"
                style={{ position: 'absolute', top: '14px', right: '14px', zIndex: 2, width: '38px', height: '38px', borderRadius: '50%', border: '1px solid oklch(0.85 0.01 80 / 0.35)', background: 'oklch(0.12 0.02 50 / 0.6)', color: 'oklch(0.97 0.01 80)', fontSize: '20px', lineHeight: 1, cursor: 'pointer' }}
              >
                ×
              </button>
              <div style={{ aspectRatio: '4/3', background: 'var(--bg-panel-2)' }}>
                <PhotoPlaceholder label={(es ? active.es : active.en).toLowerCase()} />
              </div>
              <div style={{ padding: '26px 30px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '26px', margin: 0, fontWeight: 600 }}>{es ? active.es : active.en}</h3>
                  <span style={{ color: 'var(--gold)', fontSize: '13px', letterSpacing: '1px' }}>{es ? active.tagEs : active.tagEn}</span>
                </div>
                <p className="muted" style={{ fontSize: '14px', lineHeight: 1.7, margin: '12px 0 20px' }}>{es ? active.descEs : active.descEn}</p>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                  <a href="./book.html" className="btn btn-primary">{t.book_this}</a>
                  <span className="muted" style={{ fontSize: '13px' }}>{es ? active.metaEs : active.metaEn}</span>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <Reveal as="section" style={{ paddingTop: '90px', paddingBottom: '90px', background: 'var(--bg-panel)', marginTop: '70px' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: '40px' }}>
            {[{ stat: '1:1', title: t.n1t, desc: t.n1d }, { stat: '3+', title: t.n2t, desc: t.n2d }, { stat: '100%', title: t.n3t, desc: t.n3d }].map((n) => (
              <div key={n.title}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '38px', color: 'var(--gold)', fontWeight: 600, marginBottom: '10px' }}>{n.stat}</div>
                <h3 style={{ fontSize: '17px', margin: '0 0 8px' }}>{n.title}</h3>
                <p className="muted" style={{ fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{n.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <section style={{ background: 'var(--gold)', padding: '80px 64px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', lineHeight: 1.12, color: 'var(--gold-ink)', margin: '0 0 14px', fontWeight: 600 }}>{t.cta_title}</h2>
          <p style={{ color: 'oklch(0.18 0.02 50 / 0.72)', fontSize: '16px', margin: '0 auto 30px', maxWidth: '520px', lineHeight: 1.6 }}>{t.cta_sub}</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="./book.html" className="btn btn-ink">{t.cta_btn}</a>
            <a href="tel:+14807300040" className="btn btn-ink-outline">(480) 730-0040</a>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </main>
    </>
  );
}
