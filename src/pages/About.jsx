import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import PhotoPlaceholder from '../components/PhotoPlaceholder.jsx';
import { usePrefs } from '../lib/prefs.js';
import { NAV } from '../lib/site.js';

const T = {
  en: {
    eyebrow: 'Southern Ave, Tempe', title: 'A Neighborhood Salon That Takes Nails Seriously',
    p1: 'Golden Nails & Spa is a small, family-run shop on East Southern Avenue. No conveyor belt, no rushing you out of the chair — just technicians who have been doing this long enough to get the shape right the first time.',
    p2: 'Most of our clients found us by word of mouth and stayed. That is the whole business plan: do careful work, keep the space spotless, and remember what you liked last time.',
    book: 'Book Now', see_work: 'See Our Work',
    stat1: 'Google rating', stat2: 'Google reviews', stat3: 'Days open a week', stat4: 'Would book again',
    values_title: 'How We Work', values_sub: 'Four things we refuse to cut corners on, no matter how full the book gets.',
    v1t: 'We listen first', v1d: 'Every set starts with a two-minute conversation about shape, length, and how you use your hands day to day.',
    v2t: 'Prep over speed', v2d: 'Proper cuticle work and a clean apex are why your set lasts three weeks instead of one. We do not skip it.',
    v3t: 'Honest pricing', v3d: 'The price we quote is the price you pay. Add-ons are shown before we start, never after.',
    v4t: 'Comfortable pace', v4d: 'Your appointment is yours. We do not double-book chairs or hand you off halfway through a set.',
    team_title: 'The Technicians', team_sub: 'Three sets of hands, three specialties — request whoever suits your look.',
    m1n: 'Lynn', m1r: 'LEAD NAIL ARTIST', m1b: 'Lynn builds structured acrylic and shapes almond and coffin sets that hold up to real life. If you have a photo, she is the one who will match it.', m1y: '14 years behind the chair',
    m2n: 'Bi', m2r: 'SENIOR TECHNICIAN', m2b: 'Bi is our dip powder specialist and the person to see if your natural nails need rebuilding after a rough set elsewhere.', m2y: '9 years behind the chair',
    m3n: 'B', m3r: 'NAIL ARTIST', m3b: 'B does freehand art, chrome, foil, and color work. Bring the wildest reference you have — she likes the challenge.', m3y: '6 years behind the chair',
    visit_title: 'What a Visit Looks Like', visit_sub: 'No surprises, start to finish.',
    s1t: 'Walk in or book ahead', s1d: 'Booking online holds your chair and your technician. Walk-ins are always welcome — we will tell you the honest wait at the door.',
    s2t: 'Talk it through', s2d: 'Show us a photo or describe what you want. We will tell you what will hold up on your nail beds and what will not.',
    s3t: 'Sit back', s3d: 'Full sets run 60–90 minutes. Pedicures come with a massage chair and a drink. You will not be rushed.',
    s4t: 'Leave with a plan', s4d: 'We will tell you when to come back for a fill and how to make the set last. Rebook before you leave and keep your spot.',
    clean_eyebrow: 'Sanitation', clean_title: 'The Part Nobody Advertises, But Everyone Should',
    clean_body: 'Arizona regulates nail salons for a reason. We hold ourselves above the requirement because our regulars send their families here — and that only works if the tools are genuinely clean.',
    c1: 'Files, buffers, and toe separators are single-use and opened in front of you.',
    c2: 'Metal implements are autoclave-sterilized between every single guest.',
    c3: 'Pedicure basins are disinfected with hospital-grade solution after each service.',
    c4: 'Licensed technicians only — Arizona State Board licenses posted at the front desk.',
    cta_title: 'Come see for yourself', cta_sub: 'Book a time or just walk in — we are open seven days a week on East Southern Avenue.'
  },
  es: {
    eyebrow: 'Southern Ave, Tempe', title: 'Un Salón De Barrio Que Se Toma En Serio Las Uñas',
    p1: 'Golden Nails & Spa es un pequeño salón familiar en East Southern Avenue. Sin prisas ni línea de producción — solo técnicas con la experiencia para lograr la forma correcta a la primera.',
    p2: 'La mayoría de nuestras clientas llegaron por recomendación y se quedaron. Ese es todo el plan de negocio: trabajo cuidadoso, un espacio impecable, y recordar lo que te gustó la última vez.',
    book: 'Reservar', see_work: 'Ver Nuestro Trabajo',
    stat1: 'Calificación en Google', stat2: 'Reseñas de Google', stat3: 'Días abiertos por semana', stat4: 'Volverían a reservar',
    values_title: 'Cómo Trabajamos', values_sub: 'Cuatro cosas en las que no tomamos atajos, sin importar qué tan lleno esté el día.',
    v1t: 'Primero escuchamos', v1d: 'Cada set empieza con dos minutos de conversación sobre forma, largo y cómo usas tus manos a diario.',
    v2t: 'Preparación sobre rapidez', v2d: 'El trabajo de cutícula y un ápice limpio son la razón de que tu set dure tres semanas y no una. No lo saltamos.',
    v3t: 'Precios honestos', v3d: 'El precio que te damos es el que pagas. Los extras se muestran antes de empezar, nunca después.',
    v4t: 'Ritmo cómodo', v4d: 'Tu cita es tuya. No duplicamos sillas ni te pasamos a otra persona a mitad del servicio.',
    team_title: 'Las Técnicas', team_sub: 'Tres pares de manos, tres especialidades — pide a quien mejor te acomode.',
    m1n: 'Lynn', m1r: 'ARTISTA PRINCIPAL', m1b: 'Lynn construye acrílico estructurado y da forma almendra y coffin que aguantan la vida real. Si tienes una foto, ella la iguala.', m1y: '14 años de experiencia',
    m2n: 'Bi', m2r: 'TÉCNICA SÉNIOR', m2b: 'Bi es nuestra especialista en dip powder y a quien ver si tus uñas naturales necesitan recuperarse.', m2y: '9 años de experiencia',
    m3n: 'B', m3r: 'ARTISTA DE UÑAS', m3b: 'B hace arte a mano alzada, cromo, foil y diseño de color. Trae la referencia más atrevida que tengas.', m3y: '6 años de experiencia',
    visit_title: 'Cómo Es Una Visita', visit_sub: 'Sin sorpresas, de principio a fin.',
    s1t: 'Ven sin cita o reserva', s1d: 'Reservar en línea aparta tu silla y tu técnica. Sin cita siempre eres bienvenida — te decimos la espera real en la puerta.',
    s2t: 'Lo platicamos', s2d: 'Muéstranos una foto o descríbelo. Te decimos con honestidad qué va a durar en tus uñas y qué no.',
    s3t: 'Relájate', s3d: 'Un set completo toma de 60 a 90 minutos. Las pedicuras incluyen sillón de masaje y una bebida. No te apuramos.',
    s4t: 'Sal con un plan', s4d: 'Te decimos cuándo volver para el relleno y cómo cuidar el set. Reserva antes de irte y guarda tu lugar.',
    clean_eyebrow: 'Higiene', clean_title: 'La Parte Que Nadie Anuncia, Pero Todos Deberían',
    clean_body: 'Arizona regula los salones de uñas por una razón. Nos exigimos más de lo requerido porque nuestras clientas traen a su familia aquí — y eso solo funciona si las herramientas están de verdad limpias.',
    c1: 'Limas, pulidores y separadores son de un solo uso y se abren frente a ti.',
    c2: 'Los instrumentos de metal se esterilizan en autoclave entre cada cliente.',
    c3: 'Las tinas de pedicura se desinfectan con solución de grado hospitalario tras cada servicio.',
    c4: 'Solo técnicas con licencia — licencias del Estado de Arizona visibles en recepción.',
    cta_title: 'Ven y compruébalo', cta_sub: 'Reserva una hora o simplemente pasa — abrimos los siete días en East Southern Avenue.'
  }
};

export default function About() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const t = T[lang];
  const nav = NAV[lang];

  const stats = [
    { value: '4.1★', label: t.stat1 },
    { value: '190+', label: t.stat2 },
    { value: '7', label: t.stat3 },
    { value: '98%', label: t.stat4 }
  ];
  const values = [
    { num: '01', title: t.v1t, desc: t.v1d },
    { num: '02', title: t.v2t, desc: t.v2d },
    { num: '03', title: t.v3t, desc: t.v3d },
    { num: '04', title: t.v4t, desc: t.v4d }
  ];
  const team = [
    { initial: 'L', name: t.m1n, role: t.m1r, bio: t.m1b, years: t.m1y },
    { initial: 'B', name: t.m2n, role: t.m2r, bio: t.m2b, years: t.m2y },
    { initial: 'B', name: t.m3n, role: t.m3r, bio: t.m3b, years: t.m3y }
  ];
  const steps = [
    { num: '01', title: t.s1t, desc: t.s1d },
    { num: '02', title: t.s2t, desc: t.s2d },
    { num: '03', title: t.s3t, desc: t.s3d },
    { num: '04', title: t.s4t, desc: t.s4d }
  ];
  const cleanPoints = [t.c1, t.c2, t.c3, t.c4];

  return (
    <>
      <SiteHeader
        page="about"
        nav={nav}
        lang={lang}
        toggleLang={prefs.toggleLang}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section className="container" style={{ padding: '80px 64px 60px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))', gap: '60px', alignItems: 'center' }}>
            <div>
              <div className="eyebrow">✦ {t.eyebrow}</div>
              <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,6vw,54px)', margin: '0 0 22px', fontWeight: 600, lineHeight: 1.06 }}>{t.title}</h1>
              <p className="muted" style={{ fontSize: '16px', lineHeight: 1.8, margin: '0 0 18px' }}>{t.p1}</p>
              <p className="muted" style={{ fontSize: '16px', lineHeight: 1.8, margin: '0 0 28px' }}>{t.p2}</p>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <a href="./book.html" className="btn btn-primary">{t.book}</a>
                <a href="./gallery.html" className="btn btn-outline">{t.see_work}</a>
              </div>
            </div>
            <div style={{ aspectRatio: '4/5', borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--line)' }}>
              <PhotoPlaceholder label="salon interior photo" />
            </div>
          </div>
        </section>

        <Reveal as="section" style={{ paddingTop: '70px', paddingBottom: '70px', background: 'var(--bg-panel)' }}>
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(200px,100%),1fr))', gap: '40px', textAlign: 'center' }}>
            {stats.map((s) => (
              <div key={s.label}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '46px', color: 'var(--gold)', fontWeight: 600, lineHeight: 1 }}>{s.value}</div>
                <div className="muted" style={{ fontSize: '14px', marginTop: '10px' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="container" style={{ padding: '100px 64px' }}>
          <div className="section-heading" style={{ marginBottom: '56px' }}>
            <h2>{t.values_title}</h2>
            <p>{t.values_sub}</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(280px,100%),1fr))', gap: '24px' }}>
            {values.map((v) => (
              <div key={v.num} className="card card-hover-sm" style={{ padding: '32px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'oklch(0.78 0.12 85 / 0.15)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: '19px', fontWeight: 700, marginBottom: '18px' }}>{v.num}</div>
                <h3 style={{ fontFamily: 'var(--serif)', fontSize: '22px', margin: '0 0 10px', fontWeight: 600 }}>{v.title}</h3>
                <p className="muted" style={{ fontSize: '14px', lineHeight: 1.7, margin: 0 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" style={{ paddingTop: '100px', paddingBottom: '100px', background: 'var(--bg-panel)' }}>
          <div className="container">
            <div className="section-heading" style={{ marginBottom: '56px' }}>
              <h2>{t.team_title}</h2>
              <p>{t.team_sub}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(260px,100%),1fr))', gap: '36px' }}>
              {team.map((m) => (
                <div key={m.name + m.role} style={{ textAlign: 'center' }}>
                  <div style={{ width: '160px', height: '160px', borderRadius: '50%', margin: '0 auto 20px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                    <PhotoPlaceholder shape="circle" initial={m.initial} label={`${m.name} portrait`} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '22px', margin: '0 0 4px', fontWeight: 600 }}>{m.name}</h3>
                  <div style={{ color: 'var(--gold)', fontSize: '12px', letterSpacing: '1px', marginBottom: '12px' }}>{m.role}</div>
                  <p className="muted" style={{ fontSize: '14px', lineHeight: 1.7, margin: '0 0 14px' }}>{m.bio}</p>
                  <div className="muted" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>{m.years}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal as="section" style={{ padding: '100px 64px', maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '52px' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', margin: '0 0 12px', fontWeight: 600 }}>{t.visit_title}</h2>
            <p className="muted" style={{ fontSize: '16px', margin: 0 }}>{t.visit_sub}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {steps.map((s) => (
              <div key={s.num} style={{ display: 'grid', gridTemplateColumns: '64px 1fr', gap: '24px', alignItems: 'start', padding: '26px 0', borderBottom: '1px solid var(--line)' }}>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '30px', color: 'var(--gold)', fontWeight: 600, lineHeight: 1 }}>{s.num}</div>
                <div>
                  <h3 style={{ fontSize: '18px', margin: '0 0 8px' }}>{s.title}</h3>
                  <p className="muted" style={{ fontSize: '15px', lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal as="section" className="container" style={{ paddingTop: '90px', paddingBottom: '90px', background: 'var(--bg-panel)' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: '48px', alignItems: 'center' }}>
            <div>
              <div className="eyebrow">✦ {t.clean_eyebrow}</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '34px', margin: '0 0 16px', fontWeight: 600, lineHeight: 1.15 }}>{t.clean_title}</h2>
              <p className="muted" style={{ fontSize: '15px', lineHeight: 1.8, margin: 0 }}>{t.clean_body}</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {cleanPoints.map((point) => (
                <div key={point} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--gold)', fontSize: '15px', lineHeight: 1.6 }}>✓</span>
                  <span className="muted" style={{ fontSize: '15px', lineHeight: 1.6 }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <section style={{ background: 'var(--gold)', padding: '80px 64px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', lineHeight: 1.12, color: 'var(--gold-ink)', margin: '0 0 14px', fontWeight: 600 }}>{t.cta_title}</h2>
          <p style={{ color: 'oklch(0.18 0.02 50 / 0.72)', fontSize: '16px', margin: '0 auto 30px', maxWidth: '520px', lineHeight: 1.6 }}>{t.cta_sub}</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="./book.html" className="btn btn-ink">{t.book}</a>
            <a href="./contact.html" className="btn btn-ink-outline">{nav.contact}</a>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </main>
    </>
  );
}
