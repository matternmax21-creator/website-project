import { useEffect, useMemo, useRef, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import PhotoPlaceholder from '../components/PhotoPlaceholder.jsx';
import { usePrefs, useIsMobile } from '../lib/prefs.js';
import { useAutoplayVideos } from '../lib/useAutoplayVideos.js';
import { SITE, NAV, MEDIA } from '../lib/site.js';

const SERVICES = [
  { key: 'nailcare', name: 'Classic Manicure', desc: 'Shape, cuticle care, and polish.', price: 'from $25' },
  { key: 'nailcare', name: 'Gel Manicure', desc: 'Long-lasting, chip-resistant shine.', price: 'from $35' },
  { key: 'enhancements', name: 'Dip Powder (SNS)', desc: 'Strong, natural-looking, no UV needed.', price: 'from $45' },
  { key: 'enhancements', name: 'Gel-X / Acrylic Full Set', desc: 'Durable length and shape, any style.', price: 'from $55' },
  { key: 'nailcare', name: 'Spa Pedicure', desc: 'Soak, scrub, massage, and polish.', price: 'from $40' },
  { key: 'addons', name: 'Nail Art & Add-Ons', desc: 'Chrome, ombré, and hand-painted design.', price: 'from $5' }
];

const SERVICE_CATEGORIES = [
  { key: 'all', en: 'All', es: 'Todos' },
  { key: 'nailcare', en: 'Nail Care', es: 'Cuidado' },
  { key: 'enhancements', en: 'Enhancements', es: 'Extensiones' },
  { key: 'addons', en: 'Add-Ons', es: 'Extras' }
];

const WHY_CHOOSE = [
  { initial: '1', title: 'Technicians Who Listen', desc: 'Bring a photo, get that exact look — precision is our specialty.' },
  { initial: '2', title: 'Meticulous Sanitation', desc: 'Hospital-grade sterilization and single-use files for every guest.' },
  { initial: '3', title: 'Relaxing, Welcoming Space', desc: 'Walk in or book ahead — you are never rushed here.' }
];

const FINISHES = [
  { num: '01', title: 'Chrome', desc: 'A mirror finish burnished into the top coat. Reads as liquid metal in every light.', video: MEDIA.chromeVideo },
  { num: '02', title: 'Cat-Eye', desc: 'Magnetic pigment pulled into a single band of light that moves with your hand.', video: MEDIA.catEyeVideo },
  { num: '03', title: 'Aura', desc: 'An airbrushed bloom of color from the center out. Soft edges, no hard lines.', video: MEDIA.auraVideo }
];

const TEAM = [
  { initial: 'L', name: 'Lynn', role: 'Lead Nail Artist', specialty: 'Custom sets & precise shaping' },
  { initial: 'B', name: 'Bi', role: 'Senior Nail Technician', specialty: 'Dip powder & natural nails' },
  { initial: 'B', name: 'B', role: 'Nail Artist', specialty: 'Nail art & color design' }
];

const GALLERY_TEASER = [
  { id: 1, label: 'acrylic set', category: 'acrylic' },
  { id: 2, label: 'ombré fade', category: 'dip' },
  { id: 3, label: 'gel-x extensions', category: 'gelx' },
  { id: 4, label: 'hot stone pedicure', category: 'pedicure' },
  { id: 5, label: 'chrome accent', category: 'art' },
  { id: 6, label: 'french tips', category: 'acrylic' },
  { id: 7, label: 'spa pedicure', category: 'pedicure' },
  { id: 8, label: 'hand-painted floral', category: 'art' }
];

const GALLERY_CATEGORIES = [
  { key: 'all', en: 'All', es: 'Todos' },
  { key: 'acrylic', en: 'Acrylic', es: 'Acrílico' },
  { key: 'dip', en: 'Dip / SNS', es: 'Dip / SNS' },
  { key: 'gelx', en: 'Gel-X', es: 'Gel-X' },
  { key: 'pedicure', en: 'Pedicure', es: 'Pedicura' },
  { key: 'art', en: 'Nail Art', es: 'Nail Art' }
];

const TESTIMONIALS = [
  { quote: 'My nails have never looked better and I get compliments all the time.', name: 'Bridgette B.' },
  { quote: 'So many options — jewels, chrome, foil — and pricing is very reasonable.', name: 'Rachel A.' },
  { quote: 'Always available, always fast, and my nails last over 3 weeks.', name: 'Diana W.' },
  { quote: 'She took her time and got the perfect length and look.', name: 'Pamela S.' }
];

const FAQ_DATA = [
  { q: { en: 'Do you accept walk-ins?', es: '¿Aceptan clientes sin cita?' }, a: { en: 'Yes — walk-ins are always welcome, though booking ahead guarantees your preferred time.', es: 'Sí, siempre son bienvenidos. Reservar con anticipación garantiza tu horario preferido.' } },
  { q: { en: "What's your cancellation policy?", es: '¿Cuál es la política de cancelación?' }, a: { en: "We ask for at least 24 hours' notice for cancellations or rescheduling.", es: 'Pedimos al menos 24 horas de aviso para cancelar o reprogramar.' } },
  { q: { en: 'How long does a full set take?', es: '¿Cuánto dura un set completo?' }, a: { en: 'Most full sets take 60–90 minutes depending on style and design.', es: 'La mayoría de los sets completos toman de 60 a 90 minutos según el estilo.' } },
  { q: { en: 'Do you sanitize your tools between clients?', es: '¿Desinfectan las herramientas entre clientes?' }, a: { en: 'Every tool is sterilized or single-use — sanitation is a top priority for every guest.', es: 'Cada herramienta es esterilizada o de un solo uso — la higiene es prioridad.' } },
  { q: { en: 'Can I bring a picture of the design I want?', es: '¿Puedo llevar una foto del diseño que quiero?' }, a: { en: 'Absolutely — our techs specialize in matching your inspiration photo exactly.', es: '¡Claro! Nuestras técnicas se especializan en igualar tu foto de inspiración.' } }
];

const T = {
  en: {
    hero_eyebrow: 'Tempe, Arizona', hero_title: 'Beautifully Done Nails, Every Visit',
    hero_sub: 'From classic manicures to custom nail art, Golden Nails & Spa delivers precise, long-lasting results in a clean, welcoming space.',
    hero_cta_book: 'Book Appointment', hero_cta_call: 'Call (480) 730-0040', hero_urgency: 'Appointments fill fast — most weeks book solid by Thursday.',
    stat_rating: 'Average Rating', stat_reviews: 'Google Reviews', stat_satisfaction: 'Would Book Again',
    services_title: 'Our Services', services_sub: 'A full menu of manicures, pedicures, and nail enhancements — tailored to you.', book_this: 'Book This', view_menu: 'View Full Menu & Pricing',
    why_title: 'Why Clients Keep Coming Back',
    fin_eyebrow: 'Signature finishes', fin_title: 'Three finishes worth the extra fifteen minutes', fin_sub: 'Hover to look closer. Each one is applied by hand, in the chair, in a single sitting.', fin_cta: 'Book a Signature Finish',
    studio_eyebrow: 'Inside the studio', studio_title: 'A calm room, and technicians who are not in a hurry',
    studio_body: 'Ten chairs, natural light, and a front desk that will tell you an honest wait time. We keep the pace slow enough to get the shape right the first time.',
    studio_cta: 'More about the salon',
    sp1: 'Sterilized or single-use tools for every single guest, no exceptions.',
    sp2: 'Bring an inspiration photo — matching it exactly is the whole job.',
    sp3: 'Open seven days a week, with walk-ins taken until an hour before close.',
    team_title: 'Meet Our Team', team_sub: 'The hands behind your favorite sets.',
    gallery_title: 'Recent Work', gallery_sub: 'A look at some of our favorite sets — filter by style below.',
    ba_title: 'See The Transformation', ba_sub: 'Drag to compare — real results from real sets.', ba_before: 'BEFORE', ba_after: 'AFTER',
    ig_title: 'Follow Along', ig_sub: 'More sets, more inspiration — tag us in your next set.', ig_cta: 'Follow Us on Instagram',
    testi_title: 'What Our Clients Say', testi_note: 'Reviews shown in original language.',
    referral_title: 'Refer a Friend, You Both Save $10', referral_sub: 'Share the love — when a friend books their first appointment with your name, you both get $10 off.', referral_cta: 'Ask Us In-Salon',
    faq_title: 'Frequently Asked Questions',
    booking_title: 'Book Your Appointment', booking_sub: "Pick a service, pick a time, and you're set.",
    booking_online: 'ONLINE BOOKING', booking_panel_title: 'Reserve your chair in about a minute.',
    bs1t: 'Choose your service', bs1d: 'Full menu with real pricing and how long each service takes.',
    bs2t: 'Pick your technician', bs2d: 'Request Lynn, Bi, or B — or take whoever opens up first.',
    bs3t: 'Lock in a time', bs3d: 'Live availability for the next two weeks. We confirm by text within the hour.',
    booking_panel_cta: 'Start Booking', booking_panel_note: 'Prefer to walk in? Come by any day we are open — we will give you an honest wait time at the door.',
    address_label: 'ADDRESS', hours_label: 'HOURS', phone_label: 'PHONE',
    final_eyebrow: 'BOOK TODAY', final_title: 'Ready for your next set?', final_btn: 'Book Your Appointment',
    final_sub: 'Walk in or reserve your time — either way, you leave with nails you love.',
    final_note: 'Open 7 days a week · Walk-ins welcome · 1815 E Southern Ave, Tempe'
  },
  es: {
    hero_eyebrow: 'Tempe, Arizona', hero_title: 'Uñas Hermosas En Cada Visita',
    hero_sub: 'Desde manicuras clásicas hasta nail art personalizado, Golden Nails & Spa ofrece resultados precisos y duraderos en un espacio limpio y acogedor.',
    hero_cta_book: 'Reservar Cita', hero_cta_call: 'Llamar (480) 730-0040', hero_urgency: 'Las citas se llenan rápido — la mayoría de semanas se agotan para el jueves.',
    stat_rating: 'Calificación Promedio', stat_reviews: 'Reseñas de Google', stat_satisfaction: 'Volverían a Reservar',
    services_title: 'Nuestros Servicios', services_sub: 'Un menú completo de manicuras, pedicuras y extensiones — hecho para ti.', book_this: 'Reservar', view_menu: 'Ver Menú Completo y Precios',
    why_title: 'Por Qué Nuestros Clientes Regresan',
    fin_eyebrow: 'Acabados de la casa', fin_title: 'Tres acabados que valen los quince minutos extra', fin_sub: 'Pasa el cursor para verlos de cerca. Cada uno se aplica a mano, en la silla, en una sola sesión.', fin_cta: 'Reservar un Acabado',
    studio_eyebrow: 'Dentro del salón', studio_title: 'Un espacio tranquilo, y técnicas que no tienen prisa',
    studio_body: 'Diez sillas, luz natural y una recepción que te dice el tiempo de espera real. Trabajamos con calma para lograr la forma correcta a la primera.',
    studio_cta: 'Más sobre el salón',
    sp1: 'Herramientas esterilizadas o de un solo uso para cada cliente, sin excepción.',
    sp2: 'Trae una foto de inspiración — igualarla es todo nuestro trabajo.',
    sp3: 'Abierto los siete días, con clientes sin cita hasta una hora antes del cierre.',
    team_title: 'Conoce a Nuestro Equipo', team_sub: 'Las manos detrás de tus sets favoritos.',
    gallery_title: 'Trabajos Recientes', gallery_sub: 'Un vistazo a algunos de nuestros sets favoritos — filtra por estilo.',
    ba_title: 'Mira La Transformación', ba_sub: 'Arrastra para comparar — resultados reales.', ba_before: 'ANTES', ba_after: 'DESPUÉS',
    ig_title: 'Síguenos', ig_sub: 'Más sets, más inspiración — etiquétanos en tu próximo set.', ig_cta: 'Síguenos en Instagram',
    testi_title: 'Lo Que Dicen Nuestros Clientes', testi_note: 'Reseñas mostradas en su idioma original.',
    referral_title: 'Recomienda a un Amigo, Ambos Ahorran $10', referral_sub: 'Comparte el cariño — cuando un amigo reserve su primera cita con tu nombre, ambos reciben $10 de descuento.', referral_cta: 'Pregunta en el Salón',
    faq_title: 'Preguntas Frecuentes',
    booking_title: 'Reserva Tu Cita', booking_sub: 'Elige un servicio, elige una hora, y listo.',
    booking_online: 'RESERVA EN LÍNEA', booking_panel_title: 'Aparta tu silla en menos de un minuto.',
    bs1t: 'Elige tu servicio', bs1d: 'Menú completo con precios reales y la duración de cada servicio.',
    bs2t: 'Elige tu técnica', bs2d: 'Pide a Lynn, Bi o B — o toma la primera disponible.',
    bs3t: 'Aparta tu hora', bs3d: 'Disponibilidad real para las próximas dos semanas. Confirmamos por mensaje en una hora.',
    booking_panel_cta: 'Empezar Reserva', booking_panel_note: '¿Prefieres venir sin cita? Pasa cualquier día — te damos el tiempo de espera real en la puerta.',
    address_label: 'DIRECCIÓN', hours_label: 'HORARIO', phone_label: 'TELÉFONO',
    final_eyebrow: 'RESERVA HOY', final_title: '¿Lista para tu próximo set?', final_btn: 'Reserva Tu Cita',
    final_sub: 'Ven sin cita o reserva tu hora — de cualquier forma, sales con uñas que te encantan.',
    final_note: 'Abierto los 7 días · Sin cita bienvenidas · 1815 E Southern Ave, Tempe'
  }
};

export default function Home() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const isMobile = useIsMobile(900);
  const t = T[lang];
  const es = lang === 'es';
  const nav = NAV[lang];

  const [scrolled, setScrolled] = useState(false);
  const [showFloatingBook, setShowFloatingBook] = useState(false);
  const [serviceFilter, setServiceFilter] = useState('all');
  const [galleryFilter, setGalleryFilter] = useState('all');
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [statsProgress, setStatsProgress] = useState(0);
  const [heroTilt, setHeroTilt] = useState({ x: 0, y: 0 });
  const [sliderPos, setSliderPos] = useState(50);
  const [openFaq, setOpenFaq] = useState(null);

  useAutoplayVideos([]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setShowFloatingBook(y > 600);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const start = performance.now();
    const duration = 1000;
    let raf;
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      setStatsProgress(progress);
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const filteredServices = useMemo(
    () => (serviceFilter === 'all' ? SERVICES : SERVICES.filter((s) => s.key === serviceFilter)),
    [serviceFilter]
  );
  const filteredGallery = useMemo(
    () => (galleryFilter === 'all' ? GALLERY_TEASER : GALLERY_TEASER.filter((g) => g.category === galleryFilter)),
    [galleryFilter]
  );

  const handleHeroMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setHeroTilt({ x, y });
  };
  const resetHeroMove = () => setHeroTilt({ x: 0, y: 0 });

  const activeTestimonial = TESTIMONIALS[testimonialIndex];

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div style={{ position: 'sticky', top: 0, zIndex: 51, background: scrolled ? 'var(--bg)' : 'transparent', backdropFilter: scrolled ? 'blur(10px)' : 'none', borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent', transition: 'all 0.25s ease', marginTop: '-1px' }}>
        <SiteHeader
          page="home"
          nav={nav}
          lang={lang}
          toggleLang={prefs.toggleLang}
          colorMode={colorMode}
          toggleColorMode={prefs.toggleColorMode}
          mobileMenuOpen={mobileMenuOpen}
          toggleMobileMenu={toggleMobileMenu}
        />
      </div>

      <main id="main" style={{ paddingBottom: isMobile ? '72px' : 0 }}>
        <section className="hero">
          <video className="hero-video" data-autoplay src={MEDIA.heroVideo} muted loop playsInline />
          <div className="hero-scrim" />
          <div className="hero-content">
            <div style={{ maxWidth: '640px' }}>
              <div className="eyebrow">✦ {t.hero_eyebrow}</div>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(38px, 6vw, 64px)', lineHeight: 1.06, margin: '0 0 22px', fontWeight: 600, color: 'oklch(0.97 0.01 80)' }}>
                {t.hero_title}
              </h1>
              <p style={{ color: 'oklch(0.85 0.01 80)', fontSize: '17px', lineHeight: 1.7, margin: '0 0 30px', maxWidth: '470px' }}>
                {t.hero_sub}
              </p>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <a href="./book.html" className="btn btn-primary">{t.hero_cta_book}</a>
                <a href={`tel:${SITE.phoneTel}`} className="btn btn-outline" style={{ borderColor: 'oklch(0.85 0.01 80 / 0.45)', color: 'oklch(0.95 0.01 80)' }}>
                  {t.hero_cta_call}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '24px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--gold)', animation: 'pulseDot 1.8s ease-in-out infinite', display: 'inline-block' }} />
                <span style={{ color: 'oklch(0.82 0.01 80)', fontSize: '13px' }}>{t.hero_urgency}</span>
              </div>
            </div>
            <div className="hero-rating-pill">
              <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '18px' }}>★ {SITE.rating}</div>
              <div style={{ color: 'oklch(0.82 0.01 80)', fontSize: '12px' }}>{SITE.reviewCount} Google Reviews</div>
            </div>
          </div>
        </section>

        <div className="marquee">
          <div className="marquee-track">
            {[0, 1].map((g) => (
              <div className="marquee-group" key={g}>
                <span>ACRYLIC FULL SETS</span><span style={{ color: 'var(--gold)' }}>✦</span>
                <span>DIP POWDER / SNS</span><span style={{ color: 'var(--gold)' }}>✦</span>
                <span>GEL-X EXTENSIONS</span><span style={{ color: 'var(--gold)' }}>✦</span>
                <span>SPA PEDICURES</span><span style={{ color: 'var(--gold)' }}>✦</span>
                <span>CUSTOM NAIL ART</span><span style={{ color: 'var(--gold)' }}>✦</span>
              </div>
            ))}
          </div>
        </div>

        <section className="container" style={{ padding: '64px' }}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '64px', flexWrap: 'wrap', textAlign: 'center' }}>
            <div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '44px', color: 'var(--gold)', fontWeight: 600 }}>★ {(4.1 * statsProgress).toFixed(1)}</div>
              <div className="muted" style={{ fontSize: '14px', marginTop: '6px' }}>{t.stat_rating}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '44px', color: 'var(--gold)', fontWeight: 600 }}>{Math.round(190 * statsProgress)}+</div>
              <div className="muted" style={{ fontSize: '14px', marginTop: '6px' }}>{t.stat_reviews}</div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--serif)', fontSize: '44px', color: 'var(--gold)', fontWeight: 600 }}>{Math.round(98 * statsProgress)}%</div>
              <div className="muted" style={{ fontSize: '14px', marginTop: '6px' }}>{t.stat_satisfaction}</div>
            </div>
          </div>
        </section>

        <Reveal as="section" className="container" style={{ padding: '36px 64px 100px' }}>
          <div className="section-heading">
            <h2>{t.services_title}</h2>
            <p>{t.services_sub}</p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '40px' }}>
            {SERVICE_CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                className={`chip${serviceFilter === c.key ? ' is-active' : ''}`}
                onClick={() => setServiceFilter(c.key)}
              >
                {es ? c.es : c.en}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px,100%),1fr))', gap: '24px' }}>
            {filteredServices.map((service) => (
              <div key={service.name} className="card card-hover" style={{ padding: '32px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'oklch(0.78 0.12 85 / 0.15)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', marginBottom: '18px' }}>✦</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '22px', margin: '0 0 10px', fontWeight: 600 }}>{service.name}</h3>
                <p className="muted" style={{ fontSize: '14px', lineHeight: 1.6, margin: '0 0 18px' }}>{service.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '15px' }}>{service.price}</div>
                  <a href="./book.html" className="nav-link" style={{ fontSize: '13px', fontWeight: 600, borderBottom: '1px solid var(--line)' }}>{t.book_this} →</a>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <a href="./services.html" className="link-gold">{t.view_menu} →</a>
          </div>
        </Reveal>

        <section style={{ padding: '20px 0 100px' }}>
          <div className="container" style={{ padding: '0 64px 40px', textAlign: 'center' }}>
            <div className="eyebrow">✦ {t.fin_eyebrow}</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', margin: '0 0 12px', fontWeight: 600 }}>{t.fin_title}</h2>
            <p className="muted" style={{ fontSize: '16px', margin: '0 auto', maxWidth: '520px' }}>{t.fin_sub}</p>
          </div>
          <div className="video-split" style={{ padding: '0 64px' }}>
            {FINISHES.map((f) => (
              <div className="video-split-panel" key={f.title}>
                <video data-autoplay src={f.video} muted loop playsInline />
                <div className="video-split-scrim" />
                <div className="video-split-caption">
                  <div style={{ color: 'var(--gold)', fontSize: '12px', letterSpacing: '2px', fontWeight: 700, marginBottom: '10px' }}>{f.num}</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '30px', margin: '0 0 8px', fontWeight: 600, color: 'oklch(0.97 0.01 80)' }}>{f.title}</h3>
                  <p style={{ color: 'oklch(0.84 0.01 80)', fontSize: '14px', lineHeight: 1.6, margin: 0, maxWidth: '340px' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '44px' }}>
            <a href="./book.html" className="btn btn-primary">{t.fin_cta}</a>
          </div>
        </section>

        <Reveal as="section" style={{ paddingTop: '100px', paddingBottom: '100px', background: 'var(--bg-panel)' }}>
          <div className="container">
            <div className="section-heading" style={{ marginBottom: '56px' }}>
              <h2>{t.why_title}</h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(260px,100%),1fr))', gap: '40px' }}>
              {WHY_CHOOSE.map((item) => (
                <div key={item.title} style={{ textAlign: 'center', padding: '24px', borderRadius: '8px' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--gold)', color: 'var(--gold-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: '24px', fontWeight: 700, margin: '0 auto 20px' }}>
                    {item.initial}
                  </div>
                  <h3 style={{ fontSize: '18px', margin: '0 0 10px' }}>{item.title}</h3>
                  <p className="muted" style={{ fontSize: '14px', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="container" style={{ padding: '100px 64px' }}>
          <div className="section-heading" style={{ marginBottom: '52px' }}>
            <h2>{t.team_title}</h2>
            <p>{t.team_sub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: '32px' }}>
            {TEAM.map((member) => (
              <div key={member.name} style={{ textAlign: 'center' }}>
                <div style={{ width: '140px', height: '140px', borderRadius: '50%', margin: '0 auto 18px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                  <PhotoPlaceholder shape="circle" initial={member.initial} label={`${member.name} portrait`} />
                </div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '20px', margin: '0 0 4px', fontWeight: 600 }}>{member.name}</h3>
                <div style={{ color: 'var(--gold)', fontSize: '13px', marginBottom: '8px' }}>{member.role}</div>
                <p className="muted" style={{ fontSize: '14px', margin: 0, lineHeight: 1.5 }}>{member.specialty}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="container" style={{ padding: '20px 64px 100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: '56px', alignItems: 'center' }}>
            <div style={{ position: 'relative', aspectRatio: '4/3', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--line)' }}>
              <video data-autoplay src={MEDIA.studioVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, oklch(0.13 0.02 50 / 0.35), transparent 55%)' }} />
            </div>
            <div>
              <div className="eyebrow">✦ {t.studio_eyebrow}</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', lineHeight: 1.1, margin: '0 0 18px', fontWeight: 600 }}>{t.studio_title}</h2>
              <p className="muted" style={{ fontSize: '16px', lineHeight: 1.8, margin: '0 0 30px', maxWidth: '460px' }}>{t.studio_body}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '32px' }}>
                {[t.sp1, t.sp2, t.sp3].map((point) => (
                  <div key={point} style={{ display: 'grid', gridTemplateColumns: '24px 1fr', gap: '14px', alignItems: 'start' }}>
                    <span style={{ color: 'var(--gold)', fontSize: '14px', lineHeight: 1.6 }}>✦</span>
                    <span style={{ fontSize: '15px', lineHeight: 1.6 }}>{point}</span>
                  </div>
                ))}
              </div>
              <a href="./about.html" className="link-gold">{t.studio_cta} →</a>
            </div>
          </div>
        </Reveal>

        <section style={{ position: 'relative' }}>
          <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden', zIndex: 0 }}>
            <video data-autoplay src={MEDIA.galleryVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, oklch(0.12 0.02 50 / 0.5) 0%, oklch(0.12 0.02 50 / 0.72) 60%, oklch(0.12 0.02 50 / 0.9) 100%)' }} />
          </div>
          <div style={{ position: 'relative', zIndex: 1, marginTop: '-100vh' }}>
            <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 64px', boxSizing: 'border-box' }}>
              <div className="eyebrow">✦ 1815 E SOUTHERN AVE</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,7vw,60px)', lineHeight: 1.05, margin: '0 0 18px', fontWeight: 600, color: 'oklch(0.97 0.01 80)', maxWidth: '820px' }}>
                {t.gallery_title}
              </h2>
              <p style={{ color: 'oklch(0.85 0.01 80)', fontSize: '17px', lineHeight: 1.7, margin: 0, maxWidth: '520px' }}>{t.gallery_sub}</p>
            </div>
            <div style={{ background: 'var(--bg)', paddingTop: '80px', paddingBottom: '100px' }}>
              <div className="container">
                <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '36px' }}>
                  {GALLERY_CATEGORIES.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      className={`chip${galleryFilter === c.key ? ' is-active' : ''}`}
                      onClick={() => setGalleryFilter(c.key)}
                    >
                      {es ? c.es : c.en}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(200px,100%),1fr))', gap: '18px' }}>
                  {filteredGallery.map((item) => (
                    <div key={item.id} className="card-hover-sm" style={{ aspectRatio: '1', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                      <PhotoPlaceholder label={item.label} />
                    </div>
                  ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '36px' }}>
                  <a href="./gallery.html" className="link-gold">{es ? 'Ver Toda la Galería' : 'View Full Gallery'} →</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
          <video data-autoplay src={MEDIA.studioVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'oklch(0.13 0.02 50 / 0.35)' }} />
        </div>

        <Reveal as="section" style={{ paddingTop: '100px', paddingBottom: '100px', background: 'var(--bg-panel)' }}>
          <div className="container">
            <div className="section-heading" style={{ marginBottom: '44px' }}>
              <h2>{t.ba_title}</h2>
              <p>{t.ba_sub}</p>
            </div>
            <div className="before-after">
              <div className="ba-layer">
                <PhotoPlaceholder label="after photo" />
              </div>
              <div className="ba-layer" style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}>
                <PhotoPlaceholder label="before photo" />
              </div>
              <div className="ba-tag" style={{ left: '16px' }}>{t.ba_before}</div>
              <div className="ba-tag" style={{ right: '16px' }}>{t.ba_after}</div>
              <div className="ba-handle" style={{ left: `${sliderPos}%` }} />
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="ba-range"
                aria-label="Before/after comparison slider"
              />
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="container" style={{ padding: '100px 64px' }}>
          <div className="section-heading">
            <h2>{t.ig_title}</h2>
            <p>{t.ig_sub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(150px,100%),1fr))', gap: '4px', marginBottom: '32px' }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{ aspectRatio: '1', overflow: 'hidden' }}>
                <PhotoPlaceholder label={es ? 'publicación de Instagram' : 'Instagram post'} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <a href="#" className="btn btn-outline">{t.ig_cta}</a>
          </div>
        </Reveal>

        <Reveal as="section" style={{ padding: '100px 64px', background: 'var(--bg-panel)' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', margin: '0 0 40px', fontWeight: 600 }}>{t.testi_title}</h2>
            <div style={{ minHeight: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ maxWidth: '560px' }}>
                <div style={{ color: 'var(--gold)', fontSize: '16px', marginBottom: '16px' }}>★★★★★</div>
                <p style={{ fontSize: '19px', lineHeight: 1.7, fontFamily: 'var(--serif)', fontStyle: 'italic', margin: '0 0 14px' }}>
                  &ldquo;{activeTestimonial.quote}&rdquo;
                </p>
                <div className="muted" style={{ fontSize: '14px', fontWeight: 600 }}>{activeTestimonial.name}</div>
              </div>
            </div>
            <p className="muted" style={{ fontSize: '12px', margin: '8px 0 0' }}>{t.testi_note}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
              {TESTIMONIALS.map((tm, i) => (
                <button
                  key={tm.name}
                  type="button"
                  className={`testimonial-dot${i === testimonialIndex ? ' is-active' : ''}`}
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => setTestimonialIndex(i)}
                />
              ))}
            </div>
          </div>
        </Reveal>

        <div style={{ position: 'relative', height: '240px', overflow: 'hidden' }}>
          <video data-autoplay src={MEDIA.galleryVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'oklch(0.13 0.02 50 / 0.35)' }} />
        </div>

        <Reveal as="section" style={{ padding: '72px 64px', textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 12px', fontWeight: 600 }}>{t.referral_title}</h2>
          <p className="muted" style={{ fontSize: '15px', margin: '0 0 24px' }}>{t.referral_sub}</p>
          <a href="./book.html" className="btn" style={{ border: '1px solid var(--gold)', color: 'var(--gold)' }}>{t.referral_cta}</a>
        </Reveal>

        <Reveal as="section" style={{ padding: '80px 64px', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', margin: '0 0 40px', fontWeight: 600, textAlign: 'center' }}>{t.faq_title}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQ_DATA.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div className="faq-item" key={faq.q.en}>
                  <button type="button" className="faq-question" onClick={() => setOpenFaq(isOpen ? null : i)} aria-expanded={isOpen}>
                    <span>{es ? faq.q.es : faq.q.en}</span>
                    <span className="faq-marker">{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen ? <div className="faq-answer">{es ? faq.a.es : faq.a.en}</div> : null}
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal as="section" className="container" style={{ padding: '100px 64px' }}>
          <div className="section-heading" style={{ marginBottom: '52px' }}>
            <h2>{t.booking_title}</h2>
            <p>{t.booking_sub}</p>
          </div>
          <div style={{ display: 'flex', gap: '48px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1.3', minWidth: 'min(320px,100%)' }}>
              <div className="card" style={{ padding: '40px' }}>
                <div style={{ fontSize: '12px', letterSpacing: '1.5px', color: 'var(--gold)', marginBottom: '16px' }}>{t.booking_online}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '30px', margin: '0 0 26px', fontWeight: 600, lineHeight: 1.2 }}>{t.booking_panel_title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                  {[{ num: '1', title: t.bs1t, desc: t.bs1d }, { num: '2', title: t.bs2t, desc: t.bs2d }, { num: '3', title: t.bs3t, desc: t.bs3d }].map((step) => (
                    <div key={step.num} style={{ display: 'grid', gridTemplateColumns: '34px 1fr', gap: '16px', alignItems: 'start' }}>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'oklch(0.78 0.12 85 / 0.15)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: 700 }}>
                        {step.num}
                      </div>
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>{step.title}</div>
                        <div className="muted" style={{ fontSize: '14px', lineHeight: 1.6 }}>{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <a href="./book.html" className="btn btn-primary">{t.booking_panel_cta}</a>
                  <a href={`tel:${SITE.phoneTel}`} className="btn btn-outline">{t.hero_cta_call}</a>
                </div>
                <p className="muted" style={{ fontSize: '13px', margin: '22px 0 0', lineHeight: 1.6 }}>{t.booking_panel_note}</p>
              </div>
            </div>
            <div style={{ flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h3 style={{ fontSize: '15px', letterSpacing: '1px', color: 'var(--gold)', margin: '0 0 10px' }}>{t.address_label}</h3>
                <p className="muted" style={{ margin: 0, fontSize: '15px', lineHeight: 1.6 }}>{SITE.address}<br />{SITE.cityStateZip}</p>
              </div>
              <div>
                <h3 style={{ fontSize: '15px', letterSpacing: '1px', color: 'var(--gold)', margin: '0 0 10px' }}>{t.hours_label}</h3>
                <p className="muted" style={{ margin: 0, fontSize: '15px', lineHeight: 1.8 }}>
                  Mon – Fri: 9:30am – 7:00pm<br />Saturday: 9:30am – 6:00pm<br />Sunday: 10:00am – 5:00pm
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '15px', letterSpacing: '1px', color: 'var(--gold)', margin: '0 0 10px' }}>{t.phone_label}</h3>
                <p className="muted" style={{ margin: 0, fontSize: '15px' }}>{SITE.phoneDisplay}</p>
              </div>
              <div style={{ aspectRatio: '16/10', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                <iframe title="map" src={SITE.mapEmbedSrc} style={{ width: '100%', height: '100%', border: 0 }} loading="lazy" />
              </div>
            </div>
          </div>
        </Reveal>

        <section style={{ background: 'var(--gold)', padding: '88px 64px', textAlign: 'center' }}>
          <div style={{ maxWidth: '720px', margin: '0 auto' }}>
            <div style={{ color: 'oklch(0.18 0.02 50 / 0.6)', letterSpacing: '2px', fontSize: '12px', fontWeight: 700, marginBottom: '16px' }}>✦ {t.final_eyebrow}</div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px,5vw,44px)', lineHeight: 1.1, color: 'var(--gold-ink)', margin: '0 0 16px', fontWeight: 600 }}>{t.final_title}</h2>
            <p style={{ color: 'oklch(0.18 0.02 50 / 0.72)', fontSize: '16px', lineHeight: 1.6, margin: '0 0 32px' }}>{t.final_sub}</p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="./book.html" className="btn btn-ink">{t.final_btn}</a>
              <a href={`tel:${SITE.phoneTel}`} className="btn btn-ink-outline">{t.hero_cta_call}</a>
            </div>
            <div style={{ marginTop: '28px', color: 'oklch(0.18 0.02 50 / 0.65)', fontSize: '13px' }}>{t.final_note}</div>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </main>

      {showFloatingBook && !isMobile ? (
        <a href="./book.html" className="btn btn-primary floating-book-btn">{nav.book}</a>
      ) : null}

      {isMobile ? (
        <div className="mobile-sticky-cta">
          <a href={`tel:${SITE.phoneTel}`} className="call">{t.hero_cta_call}</a>
          <a href="./book.html" className="book">{nav.book}</a>
        </div>
      ) : null}
    </>
  );
}
