import { useMemo, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import { usePrefs } from '../lib/prefs.js';
import { NAV, SITE } from '../lib/site.js';

const SERVICES = [
  { id: 'classic-mani', en: 'Classic Manicure', es: 'Manicura Clásica', descEn: 'Shape, cuticle care, and polish.', descEs: 'Limado, cutícula y esmalte.', price: 25, mins: 30 },
  { id: 'gel-mani', en: 'Gel Manicure', es: 'Manicura en Gel', descEn: 'Long-lasting, chip-resistant shine.', descEs: 'Brillo duradero y resistente.', price: 35, mins: 45 },
  { id: 'dip', en: 'Dip Powder (SNS)', es: 'Dip Powder (SNS)', descEn: 'Strong and natural-looking, no UV lamp.', descEs: 'Fuerte y natural, sin lámpara UV.', price: 45, mins: 60 },
  { id: 'acrylic', en: 'Acrylic Full Set', es: 'Set Completo de Acrílico', descEn: 'Durable length and shape, any style.', descEs: 'Largo y forma duraderos, cualquier estilo.', price: 55, mins: 75 },
  { id: 'gelx', en: 'Gel-X Extensions', es: 'Extensiones Gel-X', descEn: 'Soft-gel tips, lightweight and flexible.', descEs: 'Puntas de gel suave, ligeras y flexibles.', price: 60, mins: 75 },
  { id: 'spa-pedi', en: 'Spa Pedicure', es: 'Pedicura Spa', descEn: 'Soak, scrub, massage, and polish.', descEs: 'Remojo, exfoliación, masaje y esmalte.', price: 40, mins: 45 },
  { id: 'deluxe-pedi', en: 'Deluxe Pedicure', es: 'Pedicura Deluxe', descEn: 'Hot stones, paraffin, extended massage.', descEs: 'Piedras calientes, parafina y masaje largo.', price: 55, mins: 60 },
  { id: 'combo', en: 'Mani + Pedi Combo', es: 'Combo Mani + Pedi', descEn: 'Gel manicure paired with a spa pedicure.', descEs: 'Manicura en gel con pedicura spa.', price: 70, mins: 90 }
];

const ADDONS = [
  { id: 'chrome', en: 'Chrome finish', es: 'Acabado cromo', price: 10, mins: 10 },
  { id: 'art', en: 'Hand-painted art', es: 'Arte pintado a mano', price: 15, mins: 15 },
  { id: 'french', en: 'French tips', es: 'Puntas francesas', price: 8, mins: 10 },
  { id: 'removal', en: 'Gel / acrylic removal', es: 'Remoción de gel o acrílico', price: 10, mins: 15 },
  { id: 'paraffin', en: 'Paraffin treatment', es: 'Tratamiento de parafina', price: 12, mins: 10 }
];

const TECHS = [
  { id: 'any', en: 'First Available', es: 'Primera Disponible', initial: '✦', roleEn: 'Fastest booking', roleEs: 'Reserva más rápida', specEn: 'We match you with the technician best suited to your service.', specEs: 'Te asignamos a la técnica ideal para tu servicio.' },
  { id: 'lynn', en: 'Lynn', es: 'Lynn', initial: 'L', roleEn: 'Lead Nail Artist', roleEs: 'Artista Principal', specEn: 'Custom sets, precise shaping, and structured acrylics.', specEs: 'Sets personalizados, formas precisas y acrílico estructurado.' },
  { id: 'bi', en: 'Bi', es: 'Bi', initial: 'B', roleEn: 'Senior Technician', roleEs: 'Técnica Sénior', specEn: 'Dip powder specialist and natural-nail health.', specEs: 'Especialista en dip powder y salud de la uña natural.' },
  { id: 'b', en: 'B', es: 'B', initial: 'B', roleEn: 'Nail Artist', roleEs: 'Artista de Uñas', specEn: 'Freehand nail art, chrome, and color design.', specEs: 'Nail art a mano alzada, cromo y diseño de color.' }
];

const T = {
  en: {
    eyebrow: 'Real-Time Availability', title: 'Book Your Appointment', sub: 'Four quick steps. Choose your service, your technician, and a time that works — we confirm by text within the hour.',
    step_service: 'Service', step_tech: 'Technician', step_time: 'Date & Time', step_details: 'Your Details',
    step1_title: 'What are we doing today?', step1_sub: 'Pick one service to start — add extras below.',
    addons_title: 'Add-Ons', addons_sub: 'Optional finishing touches. Tap to add or remove.',
    step2_title: 'Who would you like?', step2_sub: 'Request a specific technician or let us match you with whoever opens up first.',
    step3_title: 'Pick a date and time', step3_sub_prefix: 'Showing openings long enough for',
    step4_title: 'Almost done', step4_sub: 'We only use this to confirm your appointment — no marketing texts.',
    label_name: 'FULL NAME', label_phone: 'PHONE NUMBER', label_email: 'EMAIL (OPTIONAL)', label_notes: 'ANYTHING WE SHOULD KNOW?',
    notes_placeholder: 'Inspiration photo, allergies, nail concerns…',
    first_time: 'This is my first visit to Golden Nails & Spa (new clients get 10% off).',
    sms_reminder: 'Text me a reminder 24 hours before my appointment.',
    back: 'Back', next: 'Continue', confirm_btn: 'Confirm Appointment',
    summary_title: 'YOUR APPOINTMENT', sum_service: 'Service', sum_addons: 'Add-ons', sum_tech: 'Technician', sum_when: 'Date & time', sum_duration: 'Duration',
    est_total: 'Estimated total', total_note: 'Final pricing depends on length and design. Nothing is charged online.',
    help_text: 'Questions or same-day request?',
    not_selected: 'Not selected yet', none: 'None',
    legend_selected: 'Selected', legend_open: 'Open', legend_booked: 'Booked',
    slots_left: 'openings left', no_slots: 'Fully booked — try another day.',
    confirm_title: "You're on the books", back_home: 'Back to Home', book_another: 'Book Another',
    err_service: 'Please choose a service to continue.', err_time: 'Please pick an available time.',
    err_name: 'Please enter your name.', err_phone: 'Please enter a valid phone number.',
    new_client: 'New client discount', ref: 'Reference'
  },
  es: {
    eyebrow: 'Disponibilidad en Tiempo Real', title: 'Reserva Tu Cita', sub: 'Cuatro pasos rápidos. Elige tu servicio, tu técnica y una hora que te funcione — confirmamos por mensaje en menos de una hora.',
    step_service: 'Servicio', step_tech: 'Técnica', step_time: 'Fecha y Hora', step_details: 'Tus Datos',
    step1_title: '¿Qué te hacemos hoy?', step1_sub: 'Elige un servicio para empezar — agrega extras abajo.',
    addons_title: 'Extras', addons_sub: 'Toques finales opcionales. Toca para agregar o quitar.',
    step2_title: '¿Con quién te gustaría?', step2_sub: 'Pide una técnica específica o deja que te asignemos a la primera disponible.',
    step3_title: 'Elige fecha y hora', step3_sub_prefix: 'Mostrando horarios con tiempo suficiente para',
    step4_title: 'Ya casi', step4_sub: 'Solo usamos esto para confirmar tu cita — sin mensajes de publicidad.',
    label_name: 'NOMBRE COMPLETO', label_phone: 'TELÉFONO', label_email: 'CORREO (OPCIONAL)', label_notes: '¿ALGO QUE DEBAMOS SABER?',
    notes_placeholder: 'Foto de inspiración, alergias, cuidados especiales…',
    first_time: 'Es mi primera visita a Golden Nails & Spa (10% de descuento para clientes nuevos).',
    sms_reminder: 'Envíenme un recordatorio 24 horas antes de mi cita.',
    back: 'Atrás', next: 'Continuar', confirm_btn: 'Confirmar Cita',
    summary_title: 'TU CITA', sum_service: 'Servicio', sum_addons: 'Extras', sum_tech: 'Técnica', sum_when: 'Fecha y hora', sum_duration: 'Duración',
    est_total: 'Total estimado', total_note: 'El precio final depende del largo y el diseño. No se cobra nada en línea.',
    help_text: '¿Preguntas o cita para hoy?',
    not_selected: 'Sin seleccionar', none: 'Ninguno',
    legend_selected: 'Elegido', legend_open: 'Libre', legend_booked: 'Ocupado',
    slots_left: 'horarios libres', no_slots: 'Día lleno — prueba otro día.',
    confirm_title: 'Tu cita está reservada', back_home: 'Volver al Inicio', book_another: 'Reservar Otra',
    err_service: 'Elige un servicio para continuar.', err_time: 'Elige un horario disponible.',
    err_name: 'Por favor ingresa tu nombre.', err_phone: 'Por favor ingresa un teléfono válido.',
    new_client: 'Descuento cliente nuevo', ref: 'Referencia'
  }
};

function hash(str) {
  let h = 7;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function getDays() {
  const out = [];
  const base = new Date();
  base.setHours(0, 0, 0, 0);
  for (let i = 0; i < 14; i++) out.push(new Date(base.getTime() + i * 86400000));
  return out;
}

function hoursFor(d) {
  const dow = d.getDay();
  if (dow === 0) return { open: 600, close: 1020 };
  if (dow === 6) return { open: 570, close: 1080 };
  return { open: 570, close: 1140 };
}

function iso(d) {
  return d.toISOString().slice(0, 10);
}

function slotsFor(d, mins, techId) {
  const { open, close } = hoursFor(d);
  const out = [];
  for (let time = open; time + mins <= close; time += 30) {
    const seed = hash(`${iso(d)}:${time}:${techId}`);
    const cap = techId === 'any' ? 3 : 5;
    out.push({ minutes: time, open: seed % 10 >= cap });
  }
  return out;
}

function fmtTime(m) {
  let h = Math.floor(m / 60);
  const mm = m % 60;
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 === 0 ? 12 : h % 12;
  return `${h}:${String(mm).padStart(2, '0')} ${ampm}`;
}

export default function Book() {
  const prefs = usePrefs();
  const { lang, colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const es = lang === 'es';
  const t = T[lang];
  const nav = NAV[lang];

  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState('');
  const [addonIds, setAddonIds] = useState([]);
  const [techId, setTechId] = useState('any');
  const [dayIndex, setDayIndex] = useState(0);
  const [time, setTime] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', email: '', notes: '' });
  const [firstTime, setFirstTime] = useState(false);
  const [reminder, setReminder] = useState(true);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [ref, setRef] = useState('');

  const days = useMemo(() => getDays(), []);
  const svc = SERVICES.find((s) => s.id === serviceId);
  const tech = TECHS.find((x) => x.id === techId);
  const mins = (svc ? svc.mins : 45) + addonIds.reduce((sum, id) => {
    const a = ADDONS.find((x) => x.id === id);
    return sum + (a ? a.mins : 0);
  }, 0);
  const day = days[dayIndex];
  const slots = svc ? slotsFor(day, mins, techId) : [];
  const openCount = slots.filter((x) => x.open).length;

  const addonTotal = addonIds.reduce((sum, id) => {
    const a = ADDONS.find((x) => x.id === id);
    return sum + (a ? a.price : 0);
  }, 0);
  const base = (svc ? svc.price : 0) + addonTotal;
  const total = firstTime ? Math.round(base * 0.9) : base;

  const dowShort = es ? ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'] : ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const monthLong = es
    ? ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const dayLabel = (d) => `${dowShort[d.getDay()]} · ${monthLong[d.getMonth()]} ${d.getDate()}`;
  const durLabel = mins >= 60 ? `${Math.floor(mins / 60)}h ${mins % 60 ? `${mins % 60}m` : ''}`.trim() : `${mins} min`;

  const svcName = svc ? (es ? svc.es : svc.en) : t.not_selected;
  const addonNames = addonIds.map((id) => {
    const a = ADDONS.find((x) => x.id === id);
    return a ? (es ? a.es : a.en) : '';
  }).join(', ');
  const whenLabel = time === null ? t.not_selected : `${dayLabel(day)} · ${fmtTime(time)}`;

  const toggleAddon = (id) => {
    setAddonIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : prev.concat([id])));
    setTime(null);
  };

  const goBack = () => {
    setStep((s) => Math.max(1, s - 1));
    setErrors({});
  };

  const goNext = () => {
    if (step === 1) {
      if (!serviceId) return setErrors({ service: t.err_service });
      setErrors({});
      return setStep(2);
    }
    if (step === 2) {
      setErrors({});
      return setStep(3);
    }
    if (step === 3) {
      if (time === null) return setErrors({ time: t.err_time });
      setErrors({});
      return setStep(4);
    }
    const next = {};
    if (!form.name.trim()) next.name = t.err_name;
    if (form.phone.replace(/\D/g, '').length < 7) next.phone = t.err_phone;
    if (Object.keys(next).length) return setErrors(next);
    setErrors({});
    setRef(`GN-${hash(form.phone + serviceId).toString(36).slice(0, 6).toUpperCase()}`);
    setSubmitted(true);
  };

  const resetBooking = () => {
    setStep(1);
    setServiceId('');
    setAddonIds([]);
    setTechId('any');
    setDayIndex(0);
    setTime(null);
    setForm({ name: '', phone: '', email: '', notes: '' });
    setFirstTime(false);
    setSubmitted(false);
    setErrors({});
  };

  const confirmMessage = es
    ? `¡Gracias, ${form.name}! Te enviaremos un mensaje al ${form.phone} para confirmar. Si necesitas cambiar algo, llámanos.`
    : `Thank you, ${form.name}! We'll text ${form.phone} to confirm within the hour. Need to change something? Just give us a call.`;

  const confirmRows = [
    { label: t.sum_service, value: svcName },
    { label: t.sum_addons, value: addonNames || t.none },
    { label: t.sum_tech, value: es ? tech.es : tech.en },
    { label: t.sum_when, value: whenLabel },
    { label: t.est_total, value: `$${total}${firstTime ? ` (${t.new_client})` : ''}` },
    { label: t.ref, value: ref }
  ];

  const stepDefs = [t.step_service, t.step_tech, t.step_time, t.step_details];

  return (
    <>
      <SiteHeader
        page="book"
        nav={nav}
        lang={lang}
        toggleLang={prefs.toggleLang}
        showBookButton={false}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section className="container" style={{ padding: '56px 64px 32px', textAlign: 'center' }}>
          <div className="eyebrow">✦ {t.eyebrow}</div>
          <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px,5vw,48px)', margin: '0 0 12px', fontWeight: 600, lineHeight: 1.1 }}>{t.title}</h1>
          <p className="muted" style={{ fontSize: '16px', margin: '0 auto', maxWidth: '520px', lineHeight: 1.6 }}>{t.sub}</p>
        </section>

        {!submitted ? (
          <section className="container" style={{ padding: '0 64px 40px' }}>
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '44px' }}>
              {stepDefs.map((label, i) => {
                const n = i + 1;
                const isActive = step === n;
                const done = step > n;
                return (
                  <div
                    key={label}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 18px', borderRadius: '999px', fontSize: '13px', fontWeight: 600,
                      border: `1px solid ${isActive ? 'var(--gold)' : 'var(--line)'}`,
                      background: isActive ? 'oklch(0.78 0.12 85 / 0.12)' : 'transparent',
                      color: isActive || done ? 'var(--text)' : 'var(--text-muted)'
                    }}
                  >
                    <span style={{
                      width: '22px', height: '22px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px',
                      background: isActive || done ? 'var(--gold)' : 'var(--line)', color: isActive || done ? 'var(--gold-ink)' : 'var(--text-muted)'
                    }}
                    >
                      {done ? '✓' : n}
                    </span>
                    <span>{label}</span>
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              <div style={{ flex: 2, minWidth: 'min(340px,100%)' }}>
                {step === 1 ? (
                  <div style={{ animation: 'fadeUp 0.4s ease' }}>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '28px', margin: '0 0 6px', fontWeight: 600 }}>{t.step1_title}</h2>
                    <p className="muted" style={{ fontSize: '14px', margin: '0 0 24px' }}>{t.step1_sub}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(260px,100%),1fr))', gap: '14px' }}>
                      {SERVICES.map((sv) => {
                        const active = serviceId === sv.id;
                        return (
                          <button
                            key={sv.id}
                            type="button"
                            onClick={() => { setServiceId(sv.id); setTime(null); setErrors({}); }}
                            style={{
                              textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', color: 'var(--text)',
                              background: active ? 'oklch(0.78 0.12 85 / 0.1)' : 'var(--bg-panel)',
                              border: `1px solid ${active ? 'var(--gold)' : 'var(--line)'}`,
                              borderRadius: '8px', padding: '20px', transition: 'all 0.2s ease'
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                              <span style={{ fontFamily: 'var(--serif)', fontSize: '19px', fontWeight: 600 }}>{es ? sv.es : sv.en}</span>
                              <span style={{ color: 'var(--gold)', fontWeight: 700, fontSize: '15px' }}>${sv.price}</span>
                            </div>
                            <div className="muted" style={{ fontSize: '13px', marginTop: '6px', lineHeight: 1.5 }}>{es ? sv.descEs : sv.descEn}</div>
                            <div className="muted" style={{ fontSize: '12px', marginTop: '10px', letterSpacing: '0.5px' }}>{sv.mins} min</div>
                          </button>
                        );
                      })}
                    </div>

                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '22px', margin: '38px 0 6px', fontWeight: 600 }}>{t.addons_title}</h3>
                    <p className="muted" style={{ fontSize: '14px', margin: '0 0 18px' }}>{t.addons_sub}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                      {ADDONS.map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          className={`chip${addonIds.includes(a.id) ? ' is-active' : ''}`}
                          onClick={() => toggleAddon(a.id)}
                        >
                          {es ? a.es : a.en} +${a.price}
                        </button>
                      ))}
                    </div>
                    {errors.service ? <div style={{ color: 'var(--error)', fontSize: '13px', marginTop: '18px' }}>{errors.service}</div> : null}
                  </div>
                ) : null}

                {step === 2 ? (
                  <div style={{ animation: 'fadeUp 0.4s ease' }}>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '28px', margin: '0 0 6px', fontWeight: 600 }}>{t.step2_title}</h2>
                    <p className="muted" style={{ fontSize: '14px', margin: '0 0 24px' }}>{t.step2_sub}</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(240px,100%),1fr))', gap: '16px' }}>
                      {TECHS.map((tc) => {
                        const active = techId === tc.id;
                        const openDays = tc.id === 'any' ? 14 : 3 + (hash(tc.id) % 5);
                        return (
                          <button
                            key={tc.id}
                            type="button"
                            onClick={() => { setTechId(tc.id); setTime(null); }}
                            style={{
                              textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', color: 'var(--text)',
                              background: active ? 'oklch(0.78 0.12 85 / 0.1)' : 'var(--bg-panel)',
                              border: `1px solid ${active ? 'var(--gold)' : 'var(--line)'}`,
                              borderRadius: '8px', padding: '20px', transition: 'all 0.2s ease'
                            }}
                          >
                            <div style={{
                              width: '46px', height: '46px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontFamily: 'var(--serif)', fontSize: '20px', fontWeight: 700, marginBottom: '14px',
                              background: active ? 'var(--gold)' : 'oklch(0.78 0.12 85 / 0.15)', color: active ? 'var(--gold-ink)' : 'var(--gold)'
                            }}
                            >
                              {tc.initial}
                            </div>
                            <div style={{ fontFamily: 'var(--serif)', fontSize: '20px', fontWeight: 600 }}>{es ? tc.es : tc.en}</div>
                            <div style={{ color: 'var(--gold)', fontSize: '12px', marginTop: '4px', letterSpacing: '0.5px' }}>{es ? tc.roleEs : tc.roleEn}</div>
                            <div className="muted" style={{ fontSize: '13px', marginTop: '10px', lineHeight: 1.5 }}>{es ? tc.specEs : tc.specEn}</div>
                            <div className="muted" style={{ fontSize: '12px', marginTop: '12px' }}>
                              {tc.id === 'any'
                                ? (es ? 'Disponible todos los días' : 'Available every day')
                                : (es ? `${openDays} días con espacio esta quincena` : `${openDays} days open in the next two weeks`)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {step === 3 ? (
                  <div style={{ animation: 'fadeUp 0.4s ease' }}>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '28px', margin: '0 0 6px', fontWeight: 600 }}>{t.step3_title}</h2>
                    <p className="muted" style={{ fontSize: '14px', margin: '0 0 24px' }}>
                      {t.step3_sub_prefix} {svc ? (es ? svc.es : svc.en).toLowerCase() : ''} ({durLabel}).
                    </p>
                    <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '26px' }}>
                      {days.map((d, i) => {
                        const active = i === dayIndex;
                        const cnt = svc ? slotsFor(d, mins, techId).filter((x) => x.open).length : 0;
                        return (
                          <button
                            key={iso(d)}
                            type="button"
                            onClick={() => { setDayIndex(i); setTime(null); }}
                            style={{
                              minWidth: '68px', padding: '12px 8px', borderRadius: '8px', cursor: 'pointer', fontFamily: 'inherit', flexShrink: 0,
                              border: `1px solid ${active ? 'var(--gold)' : 'var(--line)'}`,
                              background: active ? 'oklch(0.78 0.12 85 / 0.12)' : 'var(--bg-panel)',
                              color: 'var(--text)', transition: 'all 0.2s ease'
                            }}
                          >
                            <div style={{ fontSize: '11px', letterSpacing: '1px', opacity: 0.7 }}>{dowShort[d.getDay()]}</div>
                            <div style={{ fontFamily: 'var(--serif)', fontSize: '24px', fontWeight: 600, margin: '2px 0' }}>{d.getDate()}</div>
                            <div style={{ width: '5px', height: '5px', borderRadius: '50%', margin: '0 auto', background: cnt > 0 ? 'var(--gold)' : 'var(--line)' }} />
                          </button>
                        );
                      })}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                      <div className="muted" style={{ fontSize: '13px', letterSpacing: '0.5px' }}>{dayLabel(day)}</div>
                      <div style={{ fontSize: '13px', color: 'var(--gold)' }}>{!svc ? '' : (openCount ? `${openCount} ${t.slots_left}` : t.no_slots)}</div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(110px,100%),1fr))', gap: '10px' }}>
                      {slots.map((sl) => {
                        const active = time === sl.minutes;
                        return (
                          <button
                            key={sl.minutes}
                            type="button"
                            disabled={!sl.open}
                            onClick={() => { if (sl.open) { setTime(sl.minutes); setErrors({}); } }}
                            style={{
                              padding: '13px 6px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, fontFamily: 'inherit',
                              cursor: sl.open ? 'pointer' : 'not-allowed',
                              border: `1px solid ${active ? 'transparent' : 'var(--line)'}`,
                              background: active ? 'var(--gold)' : sl.open ? 'transparent' : 'var(--line)',
                              color: active ? 'var(--gold-ink)' : sl.open ? 'var(--text)' : 'var(--text-muted)',
                              opacity: sl.open ? 1 : 0.45,
                              textDecoration: sl.open ? 'none' : 'line-through',
                              transition: 'all 0.15s ease'
                            }}
                          >
                            {fmtTime(sl.minutes)}
                          </button>
                        );
                      })}
                    </div>
                    <div style={{ display: 'flex', gap: '20px', marginTop: '20px', flexWrap: 'wrap' }}>
                      <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--gold)', display: 'inline-block' }} />{t.legend_selected}
                      </div>
                      <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '2px', border: '1px solid var(--line)', display: 'inline-block' }} />{t.legend_open}
                      </div>
                      <div className="muted" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px' }}>
                        <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: 'var(--line)', display: 'inline-block' }} />{t.legend_booked}
                      </div>
                    </div>
                    {errors.time ? <div style={{ color: 'var(--error)', fontSize: '13px', marginTop: '18px' }}>{errors.time}</div> : null}
                  </div>
                ) : null}

                {step === 4 ? (
                  <div style={{ animation: 'fadeUp 0.4s ease' }}>
                    <h2 style={{ fontFamily: 'var(--serif)', fontSize: '28px', margin: '0 0 6px', fontWeight: 600 }}>{t.step4_title}</h2>
                    <p className="muted" style={{ fontSize: '14px', margin: '0 0 24px' }}>{t.step4_sub}</p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '520px' }}>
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
                        <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_phone}</label>
                        <input
                          value={form.phone}
                          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                          style={{ width: '100%', boxSizing: 'border-box', background: 'var(--bg-panel)', border: '1px solid var(--line)', borderRadius: '4px', padding: '14px 16px', color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit' }}
                        />
                        {errors.phone ? <div style={{ color: 'var(--error)', fontSize: '12px', marginTop: '6px' }}>{errors.phone}</div> : null}
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_email}</label>
                        <input
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          style={{ width: '100%', boxSizing: 'border-box', background: 'var(--bg-panel)', border: '1px solid var(--line)', borderRadius: '4px', padding: '14px 16px', color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit' }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', letterSpacing: '1px', color: 'var(--text-muted)', marginBottom: '8px' }}>{t.label_notes}</label>
                        <textarea
                          rows={3}
                          value={form.notes}
                          onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
                          placeholder={t.notes_placeholder}
                          style={{ width: '100%', boxSizing: 'border-box', background: 'var(--bg-panel)', border: '1px solid var(--line)', borderRadius: '4px', padding: '14px 16px', color: 'var(--text)', fontSize: '15px', fontFamily: 'inherit', resize: 'vertical' }}
                        />
                      </div>
                      <button type="button" onClick={() => setFirstTime((v) => !v)} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'inherit' }}>
                        <span style={{ width: '20px', height: '20px', flexShrink: 0, borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', border: `1px solid ${firstTime ? 'var(--gold)' : 'var(--line)'}`, background: firstTime ? 'var(--gold)' : 'transparent', color: 'var(--gold-ink)' }}>
                          {firstTime ? '✓' : ''}
                        </span>
                        <span style={{ textAlign: 'left', lineHeight: 1.5 }}>{t.first_time}</span>
                      </button>
                      <button type="button" onClick={() => setReminder((v) => !v)} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: 'var(--text-muted)', fontSize: '14px', fontFamily: 'inherit' }}>
                        <span style={{ width: '20px', height: '20px', flexShrink: 0, borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', border: `1px solid ${reminder ? 'var(--gold)' : 'var(--line)'}`, background: reminder ? 'var(--gold)' : 'transparent', color: 'var(--gold-ink)' }}>
                          {reminder ? '✓' : ''}
                        </span>
                        <span style={{ textAlign: 'left', lineHeight: 1.5 }}>{t.sms_reminder}</span>
                      </button>
                    </div>
                  </div>
                ) : null}

                <div style={{ display: 'flex', gap: '12px', marginTop: '36px', flexWrap: 'wrap' }}>
                  {step > 1 ? <button type="button" onClick={goBack} className="btn btn-outline">{t.back}</button> : null}
                  <button type="button" onClick={goNext} className="btn btn-primary">{step === 4 ? t.confirm_btn : t.next}</button>
                </div>
              </div>

              <aside className="card" style={{ flex: 1, minWidth: '280px', position: 'sticky', top: '110px', padding: '28px' }}>
                <div style={{ fontSize: '12px', letterSpacing: '1.5px', color: 'var(--gold)', marginBottom: '20px' }}>{t.summary_title}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline' }}>
                    <span className="muted" style={{ fontSize: '13px' }}>{t.sum_service}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'right', color: svc ? 'var(--text)' : 'var(--text-muted)' }}>{svcName}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline' }}>
                    <span className="muted" style={{ fontSize: '13px' }}>{t.sum_addons}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'right', color: addonNames ? 'var(--text)' : 'var(--text-muted)' }}>{addonNames || t.none}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline' }}>
                    <span className="muted" style={{ fontSize: '13px' }}>{t.sum_tech}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'right' }}>{es ? tech.es : tech.en}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline' }}>
                    <span className="muted" style={{ fontSize: '13px' }}>{t.sum_when}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'right', color: time === null ? 'var(--text-muted)' : 'var(--text)' }}>{whenLabel}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'baseline' }}>
                    <span className="muted" style={{ fontSize: '13px' }}>{t.sum_duration}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'right', color: svc ? 'var(--text)' : 'var(--text-muted)' }}>{svc ? durLabel : '—'}</span>
                  </div>
                </div>
                <div style={{ borderTop: '1px solid var(--line)', margin: '22px 0 18px' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span className="muted" style={{ fontSize: '14px' }}>{t.est_total}</span>
                  <span style={{ fontFamily: 'var(--serif)', fontSize: '30px', color: 'var(--gold)', fontWeight: 600 }}>{svc ? `$${total}` : '—'}</span>
                </div>
                <div className="muted" style={{ fontSize: '12px', marginTop: '8px', lineHeight: 1.5 }}>{t.total_note}</div>
                <div style={{ borderTop: '1px solid var(--line)', margin: '22px 0 18px' }} />
                <div className="muted" style={{ fontSize: '13px', lineHeight: 1.7 }}>
                  {t.help_text}<br />
                  <a href={`tel:${SITE.phoneTel}`} style={{ color: 'var(--gold)', textDecoration: 'none', fontWeight: 600 }}>{SITE.phoneDisplay}</a>
                </div>
              </aside>
            </div>
          </section>
        ) : (
          <section style={{ padding: '20px 64px 100px', maxWidth: '720px', margin: '0 auto', animation: 'popIn 0.45s ease' }}>
            <div className="card" style={{ border: '1px solid var(--gold)', padding: '48px', textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--gold)', color: 'var(--gold-ink)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', margin: '0 auto 22px' }}>✓</div>
              <h2 style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 10px', fontWeight: 600 }}>{t.confirm_title}</h2>
              <p className="muted" style={{ fontSize: '15px', margin: '0 0 30px', lineHeight: 1.6 }}>{confirmMessage}</p>
              <div style={{ textAlign: 'left', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '22px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {confirmRows.map((row) => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
                    <span className="muted" style={{ fontSize: '13px' }}>{row.label}</span>
                    <span style={{ fontSize: '14px', fontWeight: 600, textAlign: 'right' }}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '28px', flexWrap: 'wrap' }}>
                <a href="./index.html" className="btn btn-primary">{t.back_home}</a>
                <button type="button" onClick={resetBooking} className="btn btn-outline">{t.book_another}</button>
              </div>
            </div>
          </section>
        )}

        <SiteFooter lang={lang} />
      </main>
    </>
  );
}
