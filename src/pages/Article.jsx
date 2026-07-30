import { useEffect, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Reveal from '../components/Reveal.jsx';
import { usePrefs, useIsMobile } from '../lib/prefs.js';
import { useAutoplayVideos } from '../lib/useAutoplayVideos.js';
import { NAV, MEDIA } from '../lib/site.js';

const SECTIONS = [
  { id: 'prep', label: 'Prep is 80% of it' },
  { id: 'capping', label: 'Cap the free edge' },
  { id: 'habits', label: 'Four costly habits' },
  { id: 'oil', label: 'Cuticle oil, daily' },
  { id: 'when', label: 'When to come back' }
];

const HABITS = [
  { num: '1', title: 'Using your nails as tools', body: 'Opening cans, scraping labels, prying lids. One good impact is enough to break the seal at the tip even if nothing visibly chips.' },
  { num: '2', title: 'Hot water without gloves', body: 'Dishes and long hot showers soften the nail plate and let water creep under the edge. Gloves for dishes, and dry hands thoroughly afterward.' },
  { num: '3', title: 'Hand sanitizer on the nail', body: 'Alcohol strips the top coat over time and dulls the shine. Rub it into your palms and the backs of your hands, not across the nails.' },
  { num: '4', title: 'Filing at home mid-wear', body: 'A file catches the sealed edge and opens it up. If a nail snags, come in — an edge repair takes five minutes and is usually free.' }
];

const FAQS = [
  { q: 'Can I get gel if my nails are thin or peeling?', a: 'Yes, and it often helps — the gel acts as a protective layer while the nail grows out. We will do a lighter buff and may recommend a strengthening base coat.' },
  { q: 'Does removal damage the nail?', a: 'Not when it is done properly. Gel should be soaked off with acetone and gently pushed away, never scraped or peeled. Damage almost always comes from at-home removal.' },
  { q: 'Is gel or dip powder better for three weeks of wear?', a: 'Dip typically wears a few days longer and is more impact-resistant. Gel gives a smoother finish and a wider color range. If you work with your hands, we usually suggest dip.' },
  { q: 'How much does a gel manicure cost in Tempe?', a: 'Ours starts at $35, with removal at $10 if you are coming out of a previous set. Nail art and specialty finishes are priced separately.' }
];

const RELATED = [
  { img: MEDIA.blogDipVsAcrylic, category: 'GUIDES', title: 'Dip Powder vs. Acrylic vs. Gel-X: Which Set Is Right for You?', readTime: '6 min read' },
  { img: MEDIA.blogChipping, category: 'NAIL CARE', title: 'Why Your Polish Chips in a Week (and How to Fix It)', readTime: '6 min read' },
  { img: MEDIA.blogColorReport, category: 'TRENDS', title: 'The 2026 Nail Color Report: What Tempe Is Actually Asking For', readTime: '5 min read' }
];

export default function Article() {
  const prefs = usePrefs();
  const { colorMode, mobileMenuOpen, toggleMobileMenu } = prefs;
  const isMobile = useIsMobile(1100);
  const nav = NAV.en;

  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('prep');
  const [openFaq, setOpenFaq] = useState(0);

  useAutoplayVideos([]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      let active = SECTIONS[0].id;
      SECTIONS.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top < 160) active = sec.id;
      });
      setActiveSection(active);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="read-progress" style={{ width: `${(progress * 100).toFixed(2)}%` }} />
      <SiteHeader
        page="blog"
        nav={nav}
        lang="en"
        showLangToggle={false}
        colorMode={colorMode}
        toggleColorMode={prefs.toggleColorMode}
        mobileMenuOpen={mobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
      />

      <main>
        <section style={{ position: 'relative', minHeight: '520px', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
          <video data-autoplay src={MEDIA.galleryVideo} muted loop playsInline style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} />
          <div style={{ position: 'absolute', inset: 0, zIndex: 1, background: 'linear-gradient(0deg, oklch(0.13 0.02 50 / 0.96) 0%, oklch(0.13 0.02 50 / 0.72) 50%, oklch(0.13 0.02 50 / 0.45) 100%)' }} />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', width: '100%', margin: '0 auto', padding: '0 64px 64px', boxSizing: 'border-box' }}>
            <a href="./blog.html" style={{ color: 'oklch(0.82 0.01 80)', textDecoration: 'none', fontSize: '13px', display: 'inline-block', marginBottom: '20px' }}>← Back to the Journal</a>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap' }}>
              <span style={{ background: 'var(--gold)', color: 'var(--gold-ink)', fontSize: '11px', letterSpacing: '1.5px', fontWeight: 700, padding: '6px 12px', borderRadius: '999px' }}>NAIL CARE</span>
              <span style={{ color: 'oklch(0.82 0.01 80)', fontSize: '13px' }}>7 min read · July 18, 2026</span>
            </div>
            <h1 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(30px,6vw,54px)', lineHeight: 1.08, margin: '0 0 22px', fontWeight: 600, color: 'oklch(0.97 0.01 80)' }}>
              How to Make a Gel Manicure Last Three Weeks in Arizona Heat
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', overflow: 'hidden', border: '1px solid oklch(0.85 0.01 80 / 0.4)' }}>
                <img src={MEDIA.articleAuthorLynn} alt="Lynn, Lead Nail Artist" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div>
                <div style={{ color: 'oklch(0.95 0.01 80)', fontSize: '15px', fontWeight: 600 }}>Lynn</div>
                <div style={{ color: 'oklch(0.78 0.01 80)', fontSize: '13px' }}>Lead Nail Artist, Golden Nails &amp; Spa</div>
              </div>
            </div>
          </div>
        </section>

        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr minmax(0,720px) 1fr', gap: '48px', maxWidth: '1400px', margin: '0 auto', padding: '64px' }}>
          {!isMobile ? (
            <aside style={{ position: 'sticky', top: '110px', alignSelf: 'start', justifySelf: 'end', width: '210px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '1.5px', color: 'var(--gold)', marginBottom: '18px', fontWeight: 700 }}>IN THIS ARTICLE</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', borderLeft: '1px solid var(--line)', paddingLeft: '18px' }}>
                {SECTIONS.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    style={{
                      textDecoration: 'none', fontSize: '14px', lineHeight: 1.4,
                      color: activeSection === sec.id ? 'var(--gold)' : 'var(--text-muted)',
                      fontWeight: activeSection === sec.id ? 700 : 500,
                      transition: 'color 0.2s ease'
                    }}
                  >
                    {sec.label}
                  </a>
                ))}
              </div>
              <a href="./book.html" className="btn btn-primary btn-block" style={{ marginTop: '32px', textAlign: 'center' }}>{nav.book}</a>
            </aside>
          ) : null}

          <article style={{ minWidth: 0 }}>
            <p style={{ fontSize: '20px', lineHeight: 1.75, margin: '0 0 32px', fontFamily: 'var(--serif)', fontStyle: 'italic' }}>
              Almost every gel manicure that fails early fails for the same handful of reasons — and only one of them happens in the salon. Here is the routine we give clients who want three full weeks out of every set, written for the climate we actually live in.
            </p>

            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>
              Arizona is a hard place to keep a manicure. Humidity sits in the teens for months at a time, which pulls moisture out of the nail plate and the skin around it. Add pool chlorine, sunscreen, and hand sanitizer, and the bond between your natural nail and the gel is under more stress here than almost anywhere else in the country.
            </p>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 40px' }}>
              The good news: gel is genuinely capable of three weeks. When it lifts at day nine, something specific went wrong. Usually it is one of the four things below.
            </p>

            <h2 id="prep" style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 16px', fontWeight: 600, scrollMarginTop: '100px' }}>1. Prep is 80% of the outcome</h2>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>
              Gel does not stick to oil, dust, or loose cuticle. A proper prep means the cuticle is pushed back and cleared off the nail plate, the surface is lightly buffed to break the shine, and the nail is dehydrated right before the base coat goes on. Skip any one of those and you get lifting at the cuticle within two weeks.
            </p>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 28px' }}>
              If you moisturize your hands right before your appointment, tell your technician. We will re-dehydrate the nail rather than trap lotion under the base coat.
            </p>

            <div style={{ borderLeft: '2px solid var(--gold)', padding: '4px 0 4px 26px', margin: '0 0 40px' }}>
              <p style={{ fontFamily: 'var(--serif)', fontSize: '24px', lineHeight: 1.5, fontStyle: 'italic', margin: '0 0 10px' }}>
                &ldquo;If a set lifts in the first week, that is on us. If it lifts in week two, it is almost always aftercare.&rdquo;
              </p>
              <div className="muted" style={{ fontSize: '13px' }}>— Lynn, Lead Nail Artist</div>
            </div>

            <h2 id="capping" style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 16px', fontWeight: 600, scrollMarginTop: '100px' }}>2. Ask for a capped free edge</h2>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>
              Capping means sealing the very tip of the nail with each layer of gel. It takes an extra thirty seconds per hand and it is the single biggest difference between a set that chips at the tips and one that does not. Every technician here caps by default, but if you are getting gel anywhere and your tips wear first, this is the reason.
            </p>

            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--line)', margin: '0 0 12px', aspectRatio: '16/9' }}>
              <img src={MEDIA.articleCappedEdge} alt="Close-up of a capped free edge" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div className="muted" style={{ fontSize: '13px', margin: '0 0 40px', textAlign: 'center' }}>A capped edge seals the tip against water and wear.</div>

            <h2 id="habits" style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 16px', fontWeight: 600, scrollMarginTop: '100px' }}>3. The four habits that cost you a week</h2>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>These come up constantly at the desk. None of them are dramatic — that is exactly why they slip past.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', margin: '0 0 40px' }}>
              {HABITS.map((h) => (
                <div key={h.num} className="card" style={{ display: 'grid', gridTemplateColumns: '36px 1fr', gap: '18px', alignItems: 'start', padding: '22px 24px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'oklch(0.78 0.12 85 / 0.15)', color: 'var(--gold)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700 }}>{h.num}</div>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>{h.title}</div>
                    <div className="muted" style={{ fontSize: '15px', lineHeight: 1.7 }}>{h.body}</div>
                  </div>
                </div>
              ))}
            </div>

            <h2 id="oil" style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 16px', fontWeight: 600, scrollMarginTop: '100px' }}>4. Cuticle oil, twice a day, forever</h2>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>
              This is the one recommendation we would keep if we had to drop all the others. Oil keeps the nail plate flexible, and a flexible nail bends with impact instead of separating from the gel. In a dry climate it is not optional.
            </p>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>
              Morning and night, one drop per nail, rubbed into the skin around it. Jojoba-based oils absorb best. A bottle lasts about two months and costs less than a single repair appointment.
            </p>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 40px' }}>
              Pair that with SPF on the backs of your hands — UV fades gel color, particularly reds and corals — and you will notice the difference by the second set.
            </p>

            <div style={{ borderRadius: '10px', overflow: 'hidden', border: '1px solid var(--line)', margin: '0 0 12px', aspectRatio: '16/9' }}>
              <img src={MEDIA.articleOilApply} alt="Applying cuticle oil to a manicured nail" loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
            <div className="muted" style={{ fontSize: '13px', margin: '0 0 40px', textAlign: 'center' }}>One drop per nail, morning and night. Jojoba absorbs best.</div>

            <h2 id="when" style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 16px', fontWeight: 600, scrollMarginTop: '100px' }}>When to come back in</h2>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 24px' }}>
              Two to three weeks for gel on natural nails. Past that, regrowth changes the balance point of the nail and the gel starts levering off at the cuticle. If you see a lifted edge, resist the urge to peel — peeling takes layers of your natural nail with it and sets you back a month.
            </p>
            <p className="muted" style={{ fontSize: '17px', lineHeight: 1.85, margin: '0 0 40px' }}>Come in, we will remove it properly, and you will be out with a fresh set in under an hour.</p>

            <div className="card" style={{ padding: '36px', margin: '0 0 48px' }}>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '26px', margin: '0 0 20px', fontWeight: 600 }}>Common questions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {FAQS.map((f, i) => {
                  const isOpen = openFaq === i;
                  return (
                    <div key={f.q} style={{ borderBottom: '1px solid var(--line)', paddingBottom: '10px' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        aria-expanded={isOpen}
                        style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', padding: '12px 0', color: 'var(--text)', fontSize: '16px', fontWeight: 600, cursor: 'pointer', display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center', fontFamily: 'inherit' }}
                      >
                        <span>{f.q}</span>
                        <span style={{ color: 'var(--gold)', flexShrink: 0 }}>{isOpen ? '−' : '+'}</span>
                      </button>
                      {isOpen ? <div className="muted" style={{ fontSize: '15px', lineHeight: 1.75, padding: '0 0 14px' }}>{f.a}</div> : null}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ border: '1px solid var(--gold)', borderRadius: '10px', padding: '36px', textAlign: 'center' }}>
              <h3 style={{ fontFamily: 'var(--serif)', fontSize: '28px', margin: '0 0 10px', fontWeight: 600 }}>Want us to do the prep for you?</h3>
              <p className="muted" style={{ fontSize: '15px', lineHeight: 1.7, margin: '0 0 24px' }}>
                Book a gel manicure at our Tempe studio — capped edges, proper prep, and an honest recommendation for your nails.
              </p>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a href="./book.html" className="btn btn-primary">{nav.book}</a>
                <a href="tel:+14807300040" className="btn btn-outline">(480) 730-0040</a>
              </div>
            </div>
          </article>

          {!isMobile ? <div /> : null}
        </div>

        <Reveal as="section" style={{ borderTop: '1px solid var(--line)', paddingTop: '72px', paddingBottom: '100px' }}>
          <div className="container">
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: '32px', margin: '0 0 32px', fontWeight: 600 }}>Keep reading</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(300px,100%),1fr))', gap: '26px' }}>
              {RELATED.map((r) => (
                <a key={r.title} href="./blog.html" className="card card-hover-sm" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'var(--text)', overflow: 'hidden' }}>
                  <div style={{ aspectRatio: '16/10', overflow: 'hidden', borderBottom: '1px solid var(--line)', backgroundImage: `url(${r.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }} role="img" aria-label={r.title} />
                  <div style={{ padding: '24px' }}>
                    <div style={{ color: 'var(--gold)', fontSize: '11px', letterSpacing: '1.5px', fontWeight: 700, marginBottom: '12px' }}>{r.category}</div>
                    <h3 style={{ fontFamily: 'var(--serif)', fontSize: '21px', lineHeight: 1.3, margin: '0 0 10px', fontWeight: 600 }}>{r.title}</h3>
                    <div className="muted" style={{ fontSize: '13px' }}>{r.readTime}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <SiteFooter lang="en" />
      </main>
    </>
  );
}
