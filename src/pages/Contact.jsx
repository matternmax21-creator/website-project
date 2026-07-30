import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import { usePrefs } from '../lib/prefs.js';
import { NAV, SITE } from '../lib/site.js';

const HOURS = [
  { dow: 1, open: 570, close: 1140 },
  { dow: 2, open: 570, close: 1140 },
  { dow: 3, open: 570, close: 1140 },
  { dow: 4, open: 570, close: 1140 },
  { dow: 5, open: 570, close: 1140 },
  { dow: 6, open: 570, close: 1080 },
  { dow: 0, open: 600, close: 1020 }
];

const T = {
  en: {
    title: 'Come See Us on Southern Ave',
    sub: 'Walk in, call, or send a note — someone at the front desk reads every message and answers the same day.',
    open_now: 'Open now · closes at', closed_now: 'Closed · opens',
    q1l: 'CALL OR TEXT', q1v: SITE.phoneDisplay, q1n: 'Fastest way to reach us. Same-day openings are usually available by phone.',
    q2l: 'VISIT', q2v: SITE.address, q2n: 'Tempe, AZ 85282 — between Priest and Hardy, in the plaza with the corner sign.',
    q3l: 'BOOK ONLINE', q3v: 'Reserve a chair', q3n: 'Pick your service, technician, and time in about a minute.',
    form_title: 'Send Us a Message', form_sub: 'Group bookings, gift cards, or a question about a service — tell us what you need.',
    label_topic: 'WHAT IS THIS ABOUT?', label_name: 'YOUR NAME', label_contact: 'PHONE OR EMAIL', label_message: 'MESSAGE',
    contact_placeholder: 'Whichever you prefer we use', message_placeholder: 'Tell us what you are looking for…',
    t1: 'General question', t2: 'Group / party booking', t3: 'Gift cards', t4: 'Feedback',
    send: 'Send Message', form_note: 'We reply during business hours, usually within a few hours. This form does not book an appointment.',
    sent_title: 'Message received', send_another: 'Send Another',
    hours_label: 'HOURS', parking_label: 'PARKING & ACCESS',
    p1: 'Free lot parking directly in front of the salon — no meters, no permit.',
    p2: 'Ground-floor entrance with no steps and a wide doorway.',
    p3: 'Valley Metro bus stop on Southern Ave is a two-minute walk east.',
    faq_title: 'Before You Come In',
    f1q: 'Do I need an appointment?', f1a: 'No — walk-ins are welcome every day we are open. Booking ahead just guarantees your time and lets you request a specific technician.',
    f2q: 'What forms of payment do you take?', f2a: 'Cash, all major cards, Apple Pay, and Google Pay. Gratuity in cash is always appreciated but never expected.',
    f3q: 'Can I bring my kids?', f3a: 'Absolutely. We do child-sized manicures and pedicures, and there is seating next to every station.',
    f4q: 'Do you sell gift cards?', f4a: 'Yes, in any amount, available at the front desk. Message us here and we can have one ready before you arrive.',
    f5q: 'Something is wrong with my set — what now?', f5a: 'Call us within seven days and we will fix it at no charge. We would rather repair it than have you live with it.',
    cta_title: 'Ready when you are', cta_sub: 'Book online in under a minute, or call and we will find you a spot today.',
    err_name: 'Please enter your name.', err_contact: 'Please leave a phone number or email.', err_message: 'Please tell us how we can help.',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  },
  es: {
    title: 'Visítanos en Southern Ave',
    sub: 'Ven sin cita, llámanos o escríbenos — alguien en recepción lee cada mensaje y responde el mismo día.',
    open_now: 'Abierto · cierra a las', closed_now: 'Cerrado · abre',
    q1l: 'LLAMA O ESCRIBE', q1v: SITE.phoneDisplay, q1n: 'La forma más rápida de contactarnos. Por teléfono suele haber espacio el mismo día.',
    q2l: 'VISÍTANOS', q2v: SITE.address, q2n: 'Tempe, AZ 85282 — entre Priest y Hardy, en la plaza con el letrero de la esquina.',
    q3l: 'RESERVA EN LÍNEA', q3v: 'Aparta tu silla', q3n: 'Elige servicio, técnica y hora en menos de un minuto.',
    form_title: 'Envíanos un Mensaje', form_sub: 'Reservas de grupo, tarjetas de regalo o dudas sobre un servicio — cuéntanos qué necesitas.',
    label_topic: '¿SOBRE QUÉ ES?', label_name: 'TU NOMBRE', label_contact: 'TELÉFONO O CORREO', label_message: 'MENSAJE',
    contact_placeholder: 'El que prefieras que usemos', message_placeholder: 'Cuéntanos qué buscas…',
    t1: 'Pregunta general', t2: 'Grupo / fiesta', t3: 'Tarjetas de regalo', t4: 'Comentarios',
    send: 'Enviar Mensaje', form_note: 'Respondemos en horario laboral, normalmente en pocas horas. Este formulario no reserva una cita.',
    sent_title: 'Mensaje recibido', send_another: 'Enviar Otro',
    hours_label: 'HORARIO', parking_label: 'ESTACIONAMIENTO Y ACCESO',
    p1: 'Estacionamiento gratuito justo enfrente del salón — sin parquímetros ni permisos.',
    p2: 'Entrada a nivel de calle, sin escalones y con puerta amplia.',
    p3: 'La parada de Valley Metro en Southern Ave está a dos minutos caminando.',
    faq_title: 'Antes De Venir',
    f1q: '¿Necesito cita?', f1a: 'No — recibimos sin cita todos los días. Reservar solo garantiza tu hora y te permite pedir una técnica específica.',
    f2q: '¿Qué formas de pago aceptan?', f2a: 'Efectivo, todas las tarjetas principales, Apple Pay y Google Pay. La propina en efectivo se agradece pero nunca se espera.',
    f3q: '¿Puedo traer a mis hijos?', f3a: 'Por supuesto. Hacemos manicuras y pedicuras infantiles, y hay asientos junto a cada estación.',
    f4q: '¿Venden tarjetas de regalo?', f4a: 'Sí, por cualquier monto, disponibles en recepción. Escríbenos aquí y la tenemos lista antes de que llegues.',
    f5q: 'Algo salió mal con mi set, ¿qué hago?', f5a: 'Llámanos dentro de siete días y lo arreglamos sin costo. Preferimos repararlo a que te quedes con él así.',
    cta_title: 'Cuando tú quieras', cta_sub: 'Reserva en línea en menos de un minuto, o llámanos y te buscamos espacio hoy.',
    err_name: 'Por favor ingresa tu nombre.', err_contact: 'Déjanos un teléfono o correo.', err_message: 'Cuéntanos cómo podemos ayudarte.',
    days: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
  }
};

function fmtTime(m) {
  let h = Math.floor(m / 60);
  const mm = m % 60;
  const ampm = h >= 12 ? 'pm' : 'am';
  h = h % 12 === 0 ? 12 : h % 12;
  return `${h}:${String(mm).padStart(2, '0')}${ampm}`;
}

export default function Contact() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const t = T[lang];
  const nav = NAV[lang];

  const [topic, setTopic] = useState('t1');
  const [form, setForm] = useState({ name: '', contact: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const dow = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const today = HOURS.find((h) => h.dow === dow);
  const isOpen = !!today && mins >= today.open && mins < today.close;
  let nextOpen = today && mins < today.open ? today : null;
  if (!nextOpen) {
    const nd = (dow + 1) % 7;
    nextOpen = HOURS.find((h) => h.dow === nd);
  }
  const statusLabel = isOpen
    ? `${t.open_now} ${fmtTime(today.close)}`
    : `${t.closed_now} ${t.days[nextOpen.dow]} ${fmtTime(nextOpen.open)}`;

  const topics = [{ k: 't1', label: t.t1 }, { k: 't2', label: t.t2 }, { k: 't3', label: t.t3 }, { k: 't4', label: t.t4 }];
  const faqs = [
    { q: t.f1q, a: t.f1a }, { q: t.f2q, a: t.f2a }, { q: t.f3q, a: t.f3a }, { q: t.f4q, a: t.f4a }, { q: t.f5q, a: t.f5a }
  ];
  const quickCards = [
    { href: `tel:${SITE.phoneTel}`, label: t.q1l, value: t.q1v, note: t.q1n },
    { href: SITE.mapDirectionsHref, label: t.q2l, value: t.q2v, note: t.q2n },
    { href: './book.html', label: t.q3l, value: t.q3v, note: t.q3n }
  ];

  const handleSubmit = () => {
    const next = {};
    if (!form.name.trim()) next.name = t.err_name;
    if (!form.contact.trim()) next.contact = t.err_contact;
    if (form.message.trim().length < 5) next.message = t.err_message;
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setErrors({});
    setSent(true);
  };

  const resetForm = () => {
    setSent(false);
    setForm({ name: '', contact: '', message: '' });
    setErrors({});
  };

  return (
    <>
      <SiteHeader
        page="contact"
        nav={nav}
        lang={lang}
        toggleLang={prefs.toggleLang}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section className="container" style={{ padding: '64px 64px 40px', maxWidth: '900px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', border: '1px solid var(--line)', borderRadius: '999px', padding: '9px 18px', marginBottom: '22px' }}>
            <span style={{ width: '9px', height: '9px', borderRadius: '50%', display: 'inline-block', background: isOpen ? 'var(--gold)' : 'var(--text-muted)', animation: isOpen ? 'pulseDot 1.8s ease-in-out infinite' : 'none' }} />
            <span style={{ fontSize: '13px' }}>{statusLabel}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,6vw,52px)', margin: '0 0 14px', fontWeight: 600, lineHeight: 1.08 }}>{t.title}</h1>
          <p className="muted" style={{ fontSize: '16px', margin: 0, lineHeight: 1.7 }}>{t.sub}</p>
        </section>

        <section className="container" style={{ padding: '0 64px 40px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(240px,100%),1fr))', gap: '16px' }}>
            {quickCards.map((q) => (
              <a key={q.label} href={q.href} target={q.href.startsWith('http') ? '_blank' : undefined} rel={q.href.startsWith('http') ? 'noreferrer' : undefined} className="card card-hover-sm" style={{ padding: '28px', textDecoration: 'none', color: 'var(--text)', display: 'block' }}>
                <div style={{ fontSize: '12px', letterSpacing: '1.5px', color: 'var(--gold)', marginBottom: '12px' }}>{q.label}</div>
                <div style={{ fontFamily: 'var(--serif)', fontSize: '24px', fontWeight: 600, marginBottom: '6px' }}>{q.value}</div>
                <div className="muted" style={{ fontSize: '13px', lineHeight: 1.6 }}>{q.note}</div>
              </a>
            ))}
          </div>
        </section>

        <section className="container" style={{ padding: '60px 64px 100px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(340px,100%),1fr))', gap: '56px', alignItems: 'start' }}>
            <div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 8px', fontWeight: 600 }}>{t.form_title}</h2>
              <p className="muted" style={{ fontSize: '15px', margin: '0 0 28px', lineHeight: 1.7 }}>{t.form_sub}</p>

              {!sent ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_topic}</label>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {topics.map((tp) => (
                        <button key={tp.k} type="button" className={`chip${topic === tp.k ? ' is-active' : ''}`} onClick={() => setTopic(tp.k)}>
                          {tp.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_name}</label>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      style={{ width: '100%', boxSizing: 'border-box', background: 'var(--bg-panel)', border: '1px solid var(--line)', borderRadius: '4px', padding: '14px 16px', color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit' }}
                    />
                    {errors.name ? <div style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px' }}>{errors.name}</div> : null}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_contact}</label>
                    <input
                      value={form.contact}
                      onChange={(e) => setForm((p) => ({ ...p, contact: e.target.value }))}
                      placeholder={t.contact_placeholder}
                      style={{ width: '100%', boxSizing: 'border-box', background: 'var(--bg-panel)', border: '1px solid var(--line)', borderRadius: '4px', padding: '14px 16px', color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit' }}
                    />
                    {errors.contact ? <div style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px' }}>{errors.contact}</div> : null}
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_message}</label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                      placeholder={t.message_placeholder}
                      style={{ width: '100%', boxSizing: 'border-box', background: 'var(--bg-panel)', border: '1px solid var(--line)', borderRadius: '4px', padding: '14px 16px', color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit', resize: 'vertical' }}
                    />
                    {errors.message ? <div style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px' }}>{errors.message}</div> : null}
                  </div>
                  <button type="button" onClick={handleSubmit} className="btn btn-primary btn-block">{t.send}</button>
                  <p className="muted" style={{ fontSize: '12px', margin: 0, lineHeight: 1.6 }}>{t.form_note}</p>
                </div>
              ) : (
                <div className="card" style={{ border: '1px solid var(--gold)', padding: '44px', textAlign: 'center', animation: 'fadeUp 0.4s ease' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--gold)', color: 'var(--gold-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', margin: '0 auto 18px' }}>✓</div>
                  <h3 style={{ fontFamily: 'var(--serif)', fontSize: '26px', margin: '0 0 10px', fontWeight: 600 }}>{t.sent_title}</h3>
                  <p className="muted" style={{ fontSize: '15px', margin: '0 0 22px', lineHeight: 1.6 }}>
                    {lang === 'es'
                      ? `¡Gracias, ${form.name}! Te responderemos a ${form.contact} en horario laboral.`
                      : `Thanks, ${form.name}. We'll get back to you at ${form.contact} during business hours.`}
                  </p>
                  <button type="button" onClick={resetForm} className="btn btn-outline">{t.send_another}</button>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ aspectRatio: '4/3', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--line)' }}>
                <iframe title="Golden Nails and Spa location map" src={SITE.mapEmbedSrc} style={{ width: '100%', height: '100%', border: 0 }} loading="lazy" />
              </div>
              <a href={SITE.mapDirectionsHref} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ textAlign: 'center' }}>
                {lang === 'es' ? 'Cómo Llegar' : 'Get Directions'} →
              </a>

              <div>
                <h3 style={{ fontSize: '12px', letterSpacing: '1.5px', color: 'var(--gold)', margin: '0 0 16px' }}>{t.hours_label}</h3>
                <div>
                  {HOURS.map((h) => (
                    <div
                      key={h.dow}
                      style={{
                        display: 'flex', justifyContent: 'space-between', padding: '11px 0', fontSize: '14px', borderBottom: '1px solid var(--line)',
                        color: h.dow === dow ? 'var(--text)' : 'var(--text-muted)', fontWeight: h.dow === dow ? 700 : 400
                      }}
                    >
                      <span>{t.days[h.dow]}</span>
                      <span>{fmtTime(h.open)} – {fmtTime(h.close)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ fontSize: '12px', letterSpacing: '1.5px', color: 'var(--gold)', margin: '0 0 14px' }}>{t.parking_label}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[t.p1, t.p2, t.p3].map((p) => (
                    <div key={p} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--gold)', fontSize: '14px', lineHeight: 1.6 }}>✦</span>
                      <span className="muted" style={{ fontSize: '14px', lineHeight: 1.6 }}>{p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <Reveal as="section" style={{ padding: '90px 64px', background: 'var(--bg-panel)' }}>
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '36px', margin: '0 0 36px', fontWeight: 600, textAlign: 'center' }}>{t.faq_title}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {faqs.map((f, i) => {
                const isFaqOpen = openFaq === i;
                return (
                  <div className="faq-item" key={f.q} style={{ background: 'var(--bg)' }}>
                    <button type="button" className="faq-question" onClick={() => setOpenFaq(isFaqOpen ? null : i)} aria-expanded={isFaqOpen}>
                      <span>{f.q}</span>
                      <span className="faq-marker" style={{ fontSize: '18px' }}>{isFaqOpen ? '−' : '+'}</span>
                    </button>
                    {isFaqOpen ? <div className="faq-answer">{f.a}</div> : null}
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <section style={{ background: 'var(--gold)', padding: '80px 64px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(28px,4vw,40px)', lineHeight: 1.12, color: 'var(--gold-ink)', margin: '0 0 14px', fontWeight: 600 }}>{t.cta_title}</h2>
          <p style={{ color: 'oklch(0.18 0.02 50 / 0.72)', fontSize: '16px', margin: '0 auto 30px', maxWidth: '520px', lineHeight: 1.6 }}>{t.cta_sub}</p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="./book.html" className="btn btn-ink">{nav.book}</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btn-ink-outline">{SITE.phoneDisplay}</a>
          </div>
        </section>

        <SiteFooter lang={lang} />
      </main>
    </>
  );
}
