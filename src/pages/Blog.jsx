import { useMemo, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import { usePrefs } from '../lib/prefs.js';
import { useAutoplayVideos } from '../lib/useAutoplayVideos.js';
import { NAV, MEDIA } from '../lib/site.js';

const POSTS = [
  { id: 'gel-three-weeks', img: MEDIA.blogGel, cat: 'care', title: 'How to Make a Gel Manicure Last Three Weeks in Arizona Heat', excerpt: 'Dry air, chlorine, and 110° afternoons are hard on a fresh set. Here is what our techs actually recommend.', date: 'July 18, 2026', readTime: '7 min read' },
  { id: 'dip-vs-acrylic', img: MEDIA.blogDipVsAcrylic, cat: 'guides', title: 'Dip Powder vs. Acrylic vs. Gel-X: Which Set Is Right for You?', excerpt: 'Three very different systems, three very different maintenance routines. A plain-English comparison.', date: 'July 9, 2026', readTime: '6 min read' },
  { id: 'color-report', img: MEDIA.blogColorReport, cat: 'trends', title: 'The 2026 Nail Color Report: What Tempe Is Actually Asking For', excerpt: 'Butter yellow held on, chrome went matte, and one unexpected neutral took over our color wall.', date: 'June 28, 2026', readTime: '5 min read' },
  { id: 'sanitation', img: MEDIA.blogSanitation, cat: 'salon', title: 'What Hospital-Grade Sanitation Actually Looks Like', excerpt: 'A walk through our sterilization process, from single-use files to autoclave logs you can ask to see.', date: 'June 14, 2026', readTime: '4 min read' },
  { id: 'bridal', img: MEDIA.blogBridal, cat: 'guides', title: 'Bridal Nails: A Six-Week Timeline Before the Big Day', excerpt: 'When to trial, when to book, and why the week-of appointment matters more than the shade you pick.', date: 'June 2, 2026', readTime: '8 min read' },
  { id: 'finishes', img: MEDIA.blogFinishes, cat: 'trends', title: 'Chrome, Cat-Eye, and Aura: Three Finishes Explained', excerpt: 'How each effect is built, how long it lasts, and which one survives a week of typing.', date: 'May 21, 2026', readTime: '5 min read' },
  { id: 'chipping', img: MEDIA.blogChipping, cat: 'care', title: 'Why Your Polish Chips in a Week (and How to Fix It)', excerpt: 'Nine times out of ten it is one of four things — and three of them happen at home.', date: 'May 8, 2026', readTime: '6 min read' },
  { id: 'pedicure-season', img: MEDIA.blogPedicureSeason, cat: 'care', title: 'Pedicure Season: Prepping Feet for Arizona Sandal Weather', excerpt: 'Callus care, heel cracks, and the case for booking a deluxe pedicure before May instead of after.', date: 'April 24, 2026', readTime: '5 min read' },
  { id: 'bring-a-photo', img: MEDIA.blogBringPhoto, cat: 'salon', title: 'Bring a Photo: How to Get the Exact Set You Want', excerpt: 'What your technician is looking for in an inspiration photo, and the three details worth mentioning.', date: 'April 6, 2026', readTime: '4 min read' }
];

const CATEGORIES = [
  { key: 'all', en: 'All Posts', es: 'Todo' },
  { key: 'care', en: 'Nail Care', es: 'Cuidado' },
  { key: 'guides', en: 'Guides', es: 'Guías' },
  { key: 'trends', en: 'Trends', es: 'Tendencias' },
  { key: 'salon', en: 'Salon Life', es: 'El Salón' }
];

const CAT_LABELS = { care: 'NAIL CARE', guides: 'GUIDES', trends: 'TRENDS', salon: 'SALON LIFE' };

const T = {
  en: {
    eyebrow: 'Notes from the salon',
    hero_sub: 'Nail care that actually holds up, honest service comparisons, and what we are seeing on the color wall in Tempe.',
    featured_label: 'Featured', all_label: 'All Posts', read: 'Read', read_article: 'Read the full guide', posts_count: 'posts',
    news_title: 'Nail care tips, once a month', news_sub: 'One short email with a care tip, a new set from the studio, and any openings we have that week. No spam, unsubscribe anytime.',
    news_placeholder: 'your@email.com', news_cta: 'Subscribe', news_thanks: "You're on the list — check your inbox.",
    cta_title: 'Reading about it is nice. Sitting in the chair is better.', cta_sub: 'Book your next set in about a minute — or walk in any day we are open.',
    featuredMeta: 'Updated July 18, 2026', featuredCat: 'NAIL CARE', featuredReadTime: '7 min read',
    featuredTitle: 'How to Make a Gel Manicure Last Three Weeks in Arizona Heat',
    featuredExcerpt: 'Dry air, chlorine, and 110° afternoons are hard on a fresh set. Here is exactly what our technicians tell clients who want three full weeks out of every gel manicure.'
  },
  es: {
    eyebrow: 'Notas del salón',
    hero_sub: 'Cuidado de uñas que de verdad dura, comparaciones honestas de servicios y lo que vemos en la pared de colores en Tempe.',
    featured_label: 'Destacado', all_label: 'Todas las Notas', read: 'Leer', read_article: 'Leer la guía completa', posts_count: 'notas',
    news_title: 'Consejos de cuidado, una vez al mes', news_sub: 'Un correo corto con un consejo, un set nuevo del estudio y los horarios libres de esa semana. Sin spam.',
    news_placeholder: 'tu@correo.com', news_cta: 'Suscribirme', news_thanks: 'Ya estás en la lista — revisa tu correo.',
    cta_title: 'Leerlo está bien. Sentarte en la silla está mejor.', cta_sub: 'Reserva tu próximo set en un minuto — o ven sin cita cualquier día.',
    featuredMeta: 'Actualizado el 18 de julio de 2026', featuredCat: 'CUIDADO DE UÑAS', featuredReadTime: '7 min de lectura',
    featuredTitle: 'Cómo Hacer que una Manicura en Gel Dure Tres Semanas en el Calor de Arizona',
    featuredExcerpt: 'El aire seco, el cloro y las tardes de 43° son duros para un set nuevo. Esto es exactamente lo que nuestras técnicas recomiendan.'
  }
};

export default function Blog() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const es = lang === 'es';
  const t = T[lang];
  const nav = NAV[lang];

  const [filter, setFilter] = useState('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useAutoplayVideos([]);

  const visible = useMemo(() => (filter === 'all' ? POSTS : POSTS.filter((p) => p.cat === filter)), [filter]);

  const subscribe = () => {
    if (email.indexOf('@') > 0) setSubscribed(true);
  };

  return (
    <>
      <SiteHeader
        page="blog"
        nav={nav}
        lang={lang}
        toggleLang={prefs.toggleLang}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section style={{ position: 'relative', height: '420px', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <video data-autoplay src={MEDIA.studioVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} />
          <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(100deg, oklch(0.13 0.02 50 / 0.92) 0%, oklch(0.13 0.02 50 / 0.7) 55%, oklch(0.13 0.02 50 / 0.3) 100%)' }} />
          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="eyebrow">✦ {t.eyebrow}</div>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(34px,6vw,60px)', lineHeight: 1.05, margin: '0 0 16px', fontWeight: 600, color: 'oklch(0.97 0.01 80)' }}>The Golden Journal</h1>
            <p style={{ color: 'oklch(0.85 0.01 80)', fontSize: '17px', lineHeight: 1.7, margin: 0, maxWidth: '520px' }}>{t.hero_sub}</p>
          </div>
        </section>

        <section className="container" style={{ padding: '72px 64px 0' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap', marginBottom: '26px' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: 0, fontWeight: 600 }}>{t.featured_label}</h2>
            <div className="muted" style={{ fontSize: '13px', letterSpacing: '1px' }}>{t.featuredMeta}</div>
          </div>
          <a
            href="./article.html"
            className="card card-hover-sm featured-post-grid"
            style={{ gap: 0, overflow: 'hidden', textDecoration: 'none', color: 'var(--text)' }}
          >
            <div style={{ position: 'relative', width: '100%', minHeight: '280px', aspectRatio: '4/3', overflow: 'hidden' }}>
              <video data-autoplay src={MEDIA.galleryVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, oklch(0.13 0.02 50 / 0.4), transparent 60%)' }} />
            </div>
            <div style={{ background: 'var(--bg-panel)', padding: '48px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '18px' }}>
                <span style={{ background: 'oklch(0.78 0.12 85 / 0.15)', color: 'var(--gold)', fontSize: '11px', letterSpacing: '1.5px', fontWeight: 700, padding: '6px 12px', borderRadius: '999px' }}>{t.featuredCat}</span>
                <span className="muted" style={{ fontSize: '13px' }}>{t.featuredReadTime}</span>
              </div>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(26px,4vw,38px)', lineHeight: 1.15, margin: '0 0 16px', fontWeight: 600 }}>{t.featuredTitle}</h3>
              <p className="muted" style={{ fontSize: '16px', lineHeight: 1.75, margin: '0 0 26px' }}>{t.featuredExcerpt}</p>
              <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '14px', borderBottom: '1px solid var(--gold)', paddingBottom: '3px', alignSelf: 'flex-start' }}>{t.read_article} →</div>
            </div>
          </a>
        </section>

        <section className="container" style={{ padding: '80px 64px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap', marginBottom: '28px' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: 0, fontWeight: 600 }}>{t.all_label}</h2>
            <div className="muted" style={{ fontSize: '13px' }}>{visible.length} {t.posts_count}</div>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '36px' }}>
            {CATEGORIES.map((c) => (
              <button key={c.key} type="button" className={`chip${filter === c.key ? ' is-active' : ''}`} onClick={() => setFilter(c.key)}>
                {es ? c.es : c.en}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(320px,100%),1fr))', gap: '28px' }}>
            {visible.map((post) => (
              <Reveal as="a" key={post.id} href="./article.html" className="card card-hover-sm" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--text)', overflow: 'hidden' }}>
                <div style={{ aspectRatio: '16/10', overflow: 'hidden', borderBottom: '1px solid var(--line)', backgroundImage: `url(${post.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} role="img" aria-label={post.title} />
                <div style={{ padding: '26px 26px 28px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '14px' }}>
                    <span style={{ color: 'var(--gold)', fontSize: '11px', letterSpacing: '1.5px', fontWeight: 700 }}>{CAT_LABELS[post.cat]}</span>
                    <span className="muted" style={{ fontSize: '12px' }}>· {post.readTime}</span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '23px', lineHeight: 1.25, margin: '0 0 12px', fontWeight: 600 }}>{post.title}</h3>
                  <p className="muted" style={{ fontSize: '14px', lineHeight: 1.7, margin: '0 0 20px', flex: 1 }}>{post.excerpt}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                    <span className="muted" style={{ fontSize: '12px' }}>{post.date}</span>
                    <span style={{ color: 'var(--gold)', fontSize: '13px', fontWeight: 600 }}>{t.read} →</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="container" style={{ padding: '60px 64px 100px' }}>
          <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--line)' }}>
            <video data-autoplay src={MEDIA.heroVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'oklch(0.13 0.02 50 / 0.82)' }} />
            <div style={{ position: 'relative', zIndex: 2, padding: '72px 48px', textAlign: 'center', maxWidth: '620px', margin: '0 auto' }}>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '36px', margin: '0 0 12px', fontWeight: 600, color: 'oklch(0.97 0.01 80)' }}>{t.news_title}</h2>
              <p style={{ color: 'oklch(0.82 0.01 80)', fontSize: '15px', lineHeight: 1.7, margin: '0 0 28px' }}>{t.news_sub}</p>
              {subscribed ? (
                <div style={{ animation: 'popIn 0.4s ease', color: 'var(--gold)', fontSize: '17px', fontWeight: 600 }}>✓ {t.news_thanks}</div>
              ) : (
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.news_placeholder}
                    type="email"
                    style={{ flex: 1, minWidth: '240px', maxWidth: '340px', background: 'oklch(0.13 0.02 50 / 0.6)', border: '1px solid oklch(0.85 0.01 80 / 0.3)', borderRadius: '4px', padding: '15px 18px', color: 'oklch(0.95 0.01 80)', fontSize: '15px', fontFamily: 'inherit' }}
                  />
                  <button type="button" onClick={subscribe} className="btn btn-primary">{t.news_cta}</button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section style={{ background: 'var(--gold)', padding: '80px 64px', textAlign: 'center' }}>
          <div style={{ maxWidth: '680px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', lineHeight: 1.1, color: 'var(--gold-ink)', margin: '0 0 14px', fontWeight: 600 }}>{t.cta_title}</h2>
            <p style={{ color: 'oklch(0.18 0.02 50 / 0.72)', fontSize: '16px', lineHeight: 1.6, margin: '0 0 30px' }}>{t.cta_sub}</p>
            <a href="./book.html" className="btn btn-ink">{nav.book}</a>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </main>
    </>
  );
}
