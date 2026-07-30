import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import { usePrefs } from '../lib/prefs.js';
import { NAV } from '../lib/site.js';

const CATEGORIES = {
  en: [
    {
      title: 'Manicures',
      items: [
        { name: 'Classic Manicure', desc: 'Shape, cuticle care, polish', price: '$25' },
        { name: 'Gel Manicure', desc: 'Long-lasting, chip-resistant shine', price: '$35' },
        { name: 'Deluxe Spa Manicure', desc: 'Exfoliation, massage, hot towel, gel polish', price: '$50' },
        { name: 'Paraffin Add-On', desc: 'Deep moisture treatment', price: '+$10' }
      ]
    },
    {
      title: 'Pedicures',
      items: [
        { name: 'Classic Pedicure', desc: 'Soak, shape, callus care, polish', price: '$35' },
        { name: 'Gel Pedicure', desc: 'Long-lasting gel color', price: '$45' },
        { name: 'Deluxe Spa Pedicure', desc: 'Hot stone massage, steam treatment, premium products', price: '$60' }
      ]
    },
    {
      title: 'Enhancements',
      items: [
        { name: 'Full Set — Acrylic', desc: 'Any length or shape', price: 'from $45' },
        { name: 'Full Set — Gel-X', desc: 'Lightweight, flexible extensions', price: 'from $55' },
        { name: 'Dip Powder (SNS)', desc: 'Strong, natural finish, no UV needed', price: 'from $45' },
        { name: 'Fill-In', desc: 'Any enhancement type', price: 'from $30' }
      ]
    },
    {
      title: 'Nail Art & Add-Ons',
      items: [
        { name: 'Nail Art (per nail)', desc: 'Hand-painted design', price: '$3–10' },
        { name: 'Chrome / Ombré', desc: 'Specialty finish', price: '+$10' },
        { name: 'Gems / 3D Embellishment', desc: 'Per nail', price: '+$3' },
        { name: 'Nail Repair', desc: 'Single nail fix', price: '$5' }
      ]
    }
  ],
  es: [
    {
      title: 'Manicuras',
      items: [
        { name: 'Manicura Clásica', desc: 'Limado, cutícula, esmalte', price: '$25' },
        { name: 'Manicura en Gel', desc: 'Brillo duradero y resistente', price: '$35' },
        { name: 'Manicura Spa Deluxe', desc: 'Exfoliación, masaje, toalla caliente, esmalte en gel', price: '$50' },
        { name: 'Parafina (Extra)', desc: 'Tratamiento de hidratación profunda', price: '+$10' }
      ]
    },
    {
      title: 'Pedicuras',
      items: [
        { name: 'Pedicura Clásica', desc: 'Remojo, forma, cuidado de callos, esmalte', price: '$35' },
        { name: 'Pedicura en Gel', desc: 'Color en gel de larga duración', price: '$45' },
        { name: 'Pedicura Spa Deluxe', desc: 'Masaje con piedras calientes, vapor, productos premium', price: '$60' }
      ]
    },
    {
      title: 'Extensiones',
      items: [
        { name: 'Set Completo — Acrílico', desc: 'Cualquier largo o forma', price: 'desde $45' },
        { name: 'Set Completo — Gel-X', desc: 'Extensiones ligeras y flexibles', price: 'desde $55' },
        { name: 'Dip Powder (SNS)', desc: 'Acabado fuerte y natural, sin luz UV', price: 'desde $45' },
        { name: 'Relleno', desc: 'Cualquier tipo de extensión', price: 'desde $30' }
      ]
    },
    {
      title: 'Nail Art y Extras',
      items: [
        { name: 'Nail Art (por uña)', desc: 'Diseño pintado a mano', price: '$3–10' },
        { name: 'Cromo / Ombré', desc: 'Acabado especial', price: '+$10' },
        { name: 'Gemas / 3D', desc: 'Por uña', price: '+$3' },
        { name: 'Reparación de Uña', desc: 'Arreglo de una sola uña', price: '$5' }
      ]
    }
  ]
};

const T = {
  en: {
    title: 'Services & Pricing', sub: 'Every service is performed with sanitized, single-use tools and unhurried attention to detail.',
    comboTitle: 'Mani + Pedi Combo', comboBody: 'Bundle a gel manicure with a spa pedicure and save $10 off the individual price.', comboCta: 'Book This Combo',
    note: 'Prices vary by nail length, shape, and design complexity. Final pricing confirmed at your appointment.'
  },
  es: {
    title: 'Servicios y Precios', sub: 'Cada servicio se realiza con herramientas desinfectadas o de un solo uso y sin prisas.',
    comboTitle: 'Combo Mani + Pedi', comboBody: 'Combina una manicura en gel con una pedicura spa y ahorra $10 sobre el precio individual.', comboCta: 'Reservar Este Combo',
    note: 'Los precios varían según el largo de la uña, la forma y la complejidad del diseño. El precio final se confirma en tu cita.'
  }
};

export default function Services() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const t = T[lang];
  const nav = NAV[lang];

  return (
    <>
      <SiteHeader
        page="services"
        nav={nav}
        lang={lang}
        toggleLang={prefs.toggleLang}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section className="container" style={{ padding: '64px 64px 20px', maxWidth: '1000px', textAlign: 'center' }}>
          <a href="./index.html" className="nav-link" style={{ fontSize: '13px' }}>← {lang === 'es' ? 'Volver al Inicio' : 'Back to Home'}</a>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,5vw,48px)', margin: '20px 0 12px', fontWeight: 600 }}>{t.title}</h1>
          <p className="muted" style={{ fontSize: '16px', margin: 0 }}>{t.sub}</p>
        </section>

        <section className="container" style={{ padding: '40px 64px 100px', maxWidth: '900px', display: 'flex', flexDirection: 'column', gap: '56px' }}>
          {CATEGORIES[lang].map((cat) => (
            <Reveal key={cat.title}>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '26px', margin: '0 0 20px', fontWeight: 600, color: 'var(--gold)' }}>{cat.title}</h2>
              <div>
                {cat.items.map((item) => (
                  <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '18px 0', borderBottom: '1px solid var(--line)', gap: '24px' }}>
                    <div>
                      <div style={{ fontSize: '17px', fontWeight: 600 }}>{item.name}</div>
                      <div className="muted" style={{ fontSize: '14px', marginTop: '4px' }}>{item.desc}</div>
                    </div>
                    <div style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '16px', whiteSpace: 'nowrap' }}>{item.price}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}

          <div className="card" style={{ border: '1px solid var(--gold)', padding: '36px', textAlign: 'center' }}>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: '24px', margin: '0 0 10px', fontWeight: 600 }}>{t.comboTitle}</h3>
            <p className="muted" style={{ fontSize: '15px', margin: '0 0 18px' }}>{t.comboBody}</p>
            <a href="./book.html" className="btn btn-primary">{t.comboCta}</a>
          </div>

          <p className="muted" style={{ fontSize: '13px', textAlign: 'center', margin: 0 }}>{t.note}</p>
        </section>

        <SiteFooter lang={lang} />
      </main>
    </>
  );
}
