import { useState } from 'react';
import {
  Phone, MapPin, Menu, X, ArrowRight, ChevronRight,
  Microscope, Car, Heart, Zap, Shield, Diamond,
  CheckCircle, Star, Mail, Clock, Sparkles, Send
} from 'lucide-react';
import './index.css';

/* ─────────────────────────────────────────
   BOOKING MODAL
───────────────────────────────────────── */
interface ModalProps { onClose: () => void; }

function BookingModal({ onClose }: ModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: 'Konsultacija', date: '', note: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(6,6,10,0.85)', backdropFilter: 'blur(16px)' }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="animate-modal-in w-full max-w-lg rounded-2xl overflow-hidden"
        style={{ background: '#0C0C12', border: '1px solid rgba(184,137,58,0.2)' }}>
        
        {/* Modal header */}
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div>
            <h2 className="font-display text-2xl text-[#F0EDE8]" style={{ fontWeight: 400 }}>Zakažite Vaš termin</h2>
            <p className="text-sm mt-1" style={{ color: '#6B6762' }}>Kontaktiraćemo Vas u roku od 2h</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:bg-white/5" style={{ color: '#6B6762' }}>
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div className="p-10 flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full flex items-center justify-center animate-pulse-gold" style={{ background: 'rgba(184,137,58,0.1)', border: '1px solid rgba(184,137,58,0.3)' }}>
              <CheckCircle size={28} style={{ color: '#C49A45' }} />
            </div>
            <h3 className="font-display text-2xl" style={{ color: '#F0EDE8', fontWeight: 400 }}>Zahtev primljen</h3>
            <p className="text-sm leading-relaxed" style={{ color: '#A8A49E' }}>
              Vaš zahtev je primljen. Tim HILDENT-a će Vas kontaktirati uskoro.<br />
              <span style={{ color: '#C49A45' }}>Diskretno. Individualno. Bez čekanja.</span>
            </p>
            <button onClick={onClose} className="mt-2 btn-gold px-8 py-3 rounded-full text-sm">
              Zatvori
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs mb-1.5 tracking-wider uppercase" style={{ color: '#6B6762' }}>Ime i prezime</label>
                <input required name="name" value={form.name} onChange={handleChange} placeholder="Vaše ime"
                  className="input-gold w-full px-4 py-3 rounded-lg text-sm" />
              </div>
              <div>
                <label className="block text-xs mb-1.5 tracking-wider uppercase" style={{ color: '#6B6762' }}>Telefon</label>
                <input required name="phone" value={form.phone} onChange={handleChange} placeholder="+381 6x xxx xxx"
                  className="input-gold w-full px-4 py-3 rounded-lg text-sm" />
              </div>
            </div>
            <div>
              <label className="block text-xs mb-1.5 tracking-wider uppercase" style={{ color: '#6B6762' }}>Email adresa</label>
              <input name="email" value={form.email} onChange={handleChange} placeholder="vas@email.com"
                className="input-gold w-full px-4 py-3 rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-xs mb-1.5 tracking-wider uppercase" style={{ color: '#6B6762' }}>Vrsta usluge</label>
              <select name="service" value={form.service} onChange={handleChange}
                className="input-gold w-full px-4 py-3 rounded-lg text-sm appearance-none cursor-pointer">
                <option>Konsultacija</option>
                <option>Implantati</option>
                <option>Invisalign</option>
                <option>Estetska stomatologija</option>
                <option>Oralna hirurgija</option>
                <option>Parodontologija</option>
                <option>Dečija stomatologija</option>
                <option>Ortodoncija</option>
                <option>Anti-Aging medicina</option>
              </select>
            </div>
            <div>
              <label className="block text-xs mb-1.5 tracking-wider uppercase" style={{ color: '#6B6762' }}>Željeni datum (opciono)</label>
              <input type="date" name="date" value={form.date} onChange={handleChange}
                className="input-gold w-full px-4 py-3 rounded-lg text-sm" />
            </div>
            <div>
              <label className="block text-xs mb-1.5 tracking-wider uppercase" style={{ color: '#6B6762' }}>Napomena</label>
              <textarea name="note" value={form.note} onChange={handleChange} placeholder="Opišite kratko Vašu situaciju..." rows={3}
                className="input-gold w-full px-4 py-3 rounded-lg text-sm resize-none" />
            </div>
            <button type="submit" className="btn-gold w-full py-3.5 rounded-full text-sm flex items-center justify-center gap-2">
              <Send size={16} /> Pošalji zahtev
            </button>
            <p className="text-center text-xs" style={{ color: '#3D3A36' }}>
              🚗 Rezervisano parking mesto — Hilandarska 10, Beograd
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN APP
───────────────────────────────────────── */
export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [teaserEmail, setTeaserEmail] = useState('');
  const [teaserSent, setTeaserSent] = useState(false);

  const navLinks = [
    { href: '#o-nama', label: 'O ordinaciji' },
    { href: '#usluge', label: 'Usluge' },
    { href: '#invisalign', label: 'Invisalign' },
    { href: '#implantati', label: 'Implantati' },
    { href: '#kontakt', label: 'Kontakt' },
  ];

  const pillars = [
    {
      icon: <Microscope size={22} style={{ color: '#C49A45' }} />,
      label: 'Preciznost',
      title: 'Tehnologija naredne generacije',
      desc: 'Svaki dijagnostički korak u HILDENT-u vodi najsavremenija oprema evropskih standarda. Od digitalne radiografije do preciznih protetskih rešenja — ne radimo ništa "otprilike". Radimo tačno.',
    },
    {
      icon: <Car size={22} style={{ color: '#C49A45' }} />,
      label: 'Privilegija',
      title: 'Rezervisano parking mesto. Za Vas.',
      desc: 'Hilandarska 10 nije samo adresa — to je izjava. U gradu gde je parkiranje luksuz, HILDENT vam pruža rezervisano parking mesto ispred ulaza. Dolazite bez stresa. Odlazite s osmehom.',
      highlight: true,
    },
    {
      icon: <Heart size={22} style={{ color: '#C49A45' }} />,
      label: 'Briga',
      title: 'Individualni pristup bez izuzetka',
      desc: 'Ne postoje "standardni" tretmani u HILDENT-u. Svaki plan lečenja krojimo isključivo prema vašim potrebama, estetskim ciljevima i životnom stilu. Vaše vreme, vaš ritam, vaša udobnost — naš apsolutni prioritet.',
    },
  ];

  const services = [
    {
      id: 'estetika',
      badge: 'Estetika & Rekonstrukcija',
      title: 'Osmeh koji govorite pre nego što progovorite',
      desc: 'Estetska stomatologija u HILDENT-u nije kozmetika — to je precizna rekonstrukcija samopouzdanja. Belo punjenje kompozitom, keramički furniri i profesionalno izbeljivanje obavljamo uz pedantnu pažnju prema okluziji, boji i proporcijama lica.',
      items: ['Kompozitni ispuni estetskog kvaliteta', 'Keramički i feldšpatski furniri (veneers)', 'Profesionalno izbeljivanje u ordinaciji', 'Regeneracija karijesa bez gubitka tkiva', 'Udlage za bruksizam (noćna zaštita)', 'Endodoncija — lečenje kanala korena'],
      icon: <Diamond size={20} style={{ color: '#C49A45' }} />,
      accentPos: 'top-right',
    },
    {
      id: 'implantati',
      badge: 'Implantati & Hirurgija',
      title: 'Trajan koren za trajni osmeh',
      desc: 'Kada je reč o implantima, HILDENT ne prihvata ništa osim optimalnog. Radimo isključivo sa implantatima vodećih svetskih proizvođača — Nobel Biocare, Alpha Bio i Straumann — garantujući biokompatibilnost i estetski rezultat nerazaznatljiv od prirodnog zuba.',
      items: ['Implantati Nobel Biocare / Alpha Bio / Straumann', 'Sinus Lift operacija (augmentacija kosti)', 'Rutinske i kompleksne ekstrakcije', 'All on 4 / All on 6 na implantatima', 'BioHPP i Co-Cr konstrukcije', 'Krunice i mostovi — metal-keramika i cirkonijum'],
      icon: <Shield size={20} style={{ color: '#C49A45' }} />,
      badge2: 'Nobel · Straumann · Alpha Bio',
      accentPos: 'bottom-left',
    },
    {
      id: 'invisalign',
      badge: 'Ravnanje & Ortodoncija',
      title: 'Diskrecija u svakom koraku',
      desc: 'HILDENT je vaše rešenje ako želite ravne zube bez metalnih aparatića koji odaju tretman. Kao licencirani Invisalign partner, Dr. Bratić kreira personalizovane planove ravnanja kroz serije prozirnih udlaga — nevidljivih, bezbednih i prilagodljivo fleksibilnih.',
      items: ['Invisalign (paketi do 7, 14, 20 ili 21+ udlaga)', 'Fiksni aparatići — metalni i estetski (keramički)', 'Mobilni ortodontski aparati za decu', 'Retencione folije nakon ortodontskog lečenja', 'Pečatiranje fisura i fluoridacija', 'Parodontna terapija — ultrazvučno čišćenje, air polishing'],
      icon: <Sparkles size={20} style={{ color: '#C49A45' }} />,
      badge2: 'Licencirani Invisalign partner',
      accentPos: 'top-left',
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#06060A', color: '#F0EDE8' }}>

      {/* ── GLOW ORBS ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        <div className="orb w-[600px] h-[600px]" style={{ top: '-10%', left: '20%', background: 'radial-gradient(circle, rgba(184,137,58,0.06) 0%, transparent 70%)' }} />
        <div className="orb w-[500px] h-[500px]" style={{ top: '40%', right: '-10%', background: 'radial-gradient(circle, rgba(184,137,58,0.04) 0%, transparent 70%)' }} />
        <div className="orb w-[400px] h-[400px]" style={{ bottom: '10%', left: '-5%', background: 'radial-gradient(circle, rgba(184,137,58,0.04) 0%, transparent 70%)' }} />
      </div>

      {/* ── NAVBAR ── */}
      <header className="sticky top-0 z-[100]" style={{ background: 'rgba(6,6,10,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C49A45, #B8893A)', boxShadow: '0 0 20px rgba(184,137,58,0.3)' }}>
              <span className="text-xs font-bold" style={{ color: '#06060A' }}>H</span>
            </div>
            <div>
              <span className="font-display text-lg tracking-[0.2em]" style={{ fontWeight: 400, color: '#F0EDE8', letterSpacing: '0.18em' }}>HILDENT</span>
              <span className="hidden sm:block text-[10px] tracking-widest uppercase" style={{ color: '#6B6762', marginTop: '-2px' }}>Dr. Igor Bratić</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} className="nav-link text-sm font-medium" style={{ color: '#A8A49E', letterSpacing: '0.02em' }}>
                {l.label}
              </a>
            ))}
            <a href="#" className="nav-link text-sm font-medium flex items-center gap-1" style={{ color: '#A8A49E' }}>
              Anti-Aging
              <span className="text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-widest" style={{ background: 'rgba(184,137,58,0.15)', color: '#C49A45', border: '1px solid rgba(184,137,58,0.25)' }}>Uskoro</span>
            </a>
          </nav>

          {/* Right */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:+381653223093" className="flex items-center gap-2 text-sm transition-colors hover:text-yellow-400" style={{ color: '#A8A49E' }}>
              <Phone size={14} style={{ color: '#C49A45' }} />
              +381 65 32 23 093
            </a>
            <button id="nav-book-btn" onClick={() => setModalOpen(true)} className="btn-gold px-5 py-2.5 rounded-full text-xs tracking-wider uppercase">
              Zakažite termin
            </button>
          </div>

          {/* Mobile burger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg transition-all hover:bg-white/5" style={{ color: '#A8A49E' }}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden mobile-menu px-6 py-5 space-y-4" style={{ background: '#0C0C12', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="block text-sm py-2 transition-colors hover:text-yellow-400" style={{ color: '#A8A49E' }}>
                {l.label}
              </a>
            ))}
            <a href="#" className="flex items-center gap-2 text-sm py-2" style={{ color: '#A8A49E' }}>
              Anti-Aging
              <span className="text-[9px] px-1.5 py-0.5 rounded-full uppercase tracking-widest" style={{ background: 'rgba(184,137,58,0.15)', color: '#C49A45' }}>Uskoro</span>
            </a>
            <div className="pt-2 border-t space-y-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <a href="tel:+381653223093" className="flex items-center gap-2 text-sm" style={{ color: '#A8A49E' }}>
                <Phone size={14} style={{ color: '#C49A45' }} /> +381 65 32 23 093
              </a>
              <button onClick={() => { setModalOpen(true); setMobileOpen(false); }} className="btn-gold w-full py-3 rounded-full text-xs tracking-wider uppercase">
                Zakažite termin
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden" style={{ zIndex: 1 }}>
        {/* Subtle grid */}
        <div className="absolute inset-0 pointer-events-none" style={{
          backgroundImage: 'linear-gradient(rgba(184,137,58,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(184,137,58,0.04) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 0%, transparent 100%)'
        }} />

        <div className="relative max-w-7xl mx-auto px-6 py-32 lg:py-40 w-full" style={{ zIndex: 2 }}>
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <div className="animate-fade-in-up flex items-center gap-3 mb-8">
              <div className="divider-gold" />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#C49A45' }}>Hilandarska 10 · Beograd</span>
            </div>

            {/* Main headline */}
            <h1 className="animate-fade-in-up delay-100 font-display leading-[1.05] mb-6" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 300, color: '#F0EDE8' }}>
              Vaš osmeh.<br />
              <span className="gold-text" style={{ fontStyle: 'italic' }}>Precizan do savršenstva.</span>
            </h1>

            {/* Subheadline */}
            <p className="animate-fade-in-up delay-200 text-lg leading-relaxed mb-4" style={{ color: '#A8A49E', maxWidth: '540px' }}>
              U samom centru Beograda, praksa Dr. Igora Bratića definiše novi standard privatne stomatologije. Svaki tretman je čin preciznosti. Svaki pacijent — individualna priča.
            </p>

            {/* Parking badge */}
            <div className="animate-fade-in-up delay-300 inline-flex items-center gap-2 px-4 py-2 rounded-full mb-10 animate-border-glow" style={{ background: 'rgba(184,137,58,0.06)', border: '1px solid rgba(184,137,58,0.15)' }}>
              <Car size={14} style={{ color: '#C49A45' }} />
              <span className="text-xs tracking-wide" style={{ color: '#A8A49E' }}>Rezervisano parking mesto za sve pacijente</span>
            </div>

            {/* CTAs */}
            <div className="animate-fade-in-up delay-400 flex flex-wrap items-center gap-4">
              <button id="hero-cta-btn" onClick={() => setModalOpen(true)} className="btn-gold px-8 py-4 rounded-full text-sm tracking-wide flex items-center gap-2">
                Zakažite konsultaciju <ArrowRight size={16} />
              </button>
              <a href="#o-nama" className="btn-outline-gold px-8 py-4 rounded-full text-sm tracking-wide flex items-center gap-2">
                Upoznajte ordinaciju <ChevronRight size={16} />
              </a>
            </div>

            {/* Micro copy */}
            <p className="animate-fade-in-up delay-500 mt-6 text-xs tracking-widest" style={{ color: '#3D3A36' }}>
              Diskretno · Individualno · Bez čekanja
            </p>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: 'linear-gradient(to bottom, transparent, #06060A)' }} />

        {/* Floating stat cards — desktop only */}
        <div className="hidden lg:flex absolute right-12 bottom-24 flex-col gap-3" style={{ zIndex: 2 }}>
          {[
            { num: '15+', label: 'godina iskustva' },
            { num: '3', label: 'premium brenda implantata' },
            { num: '100%', label: 'individualan pristup' },
          ].map((s, i) => (
            <div key={i} className={`animate-fade-in-up delay-${(i + 4) * 100} px-5 py-3 rounded-xl flex items-center gap-4`}
              style={{ background: 'rgba(12,12,18,0.9)', border: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}>
              <span className="font-display text-2xl gold-text" style={{ fontWeight: 600 }}>{s.num}</span>
              <span className="text-xs" style={{ color: '#6B6762' }}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section id="o-nama" className="relative py-28 lg:py-36" style={{ zIndex: 1 }}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="mb-16 lg:mb-20">
            <div className="flex items-center gap-3 mb-4">
              <div className="divider-gold" />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#C49A45' }}>Naš pristup</span>
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#F0EDE8' }}>
              Tri načela na kojima počiva<br />
              <span className="gold-text" style={{ fontStyle: 'italic' }}>svaki tretman koji radimo.</span>
            </h2>
          </div>

          {/* Pillar cards */}
          <div className="grid md:grid-cols-3 gap-5">
            {pillars.map((p, i) => (
              <div key={i} className={`pillar-card service-card relative p-8 rounded-2xl ${p.highlight ? 'glass-gold' : 'glass'}`}
                style={p.highlight ? {} : {}}>
                {p.highlight && (
                  <div className="absolute -top-2.5 left-6">
                    <span className="text-[10px] px-3 py-1 rounded-full tracking-widest uppercase" style={{ background: 'linear-gradient(135deg, #C49A45, #B8893A)', color: '#06060A', fontWeight: 600 }}>
                      Ekskluzivna pogodnost
                    </span>
                  </div>
                )}
                <div className="icon-ring mb-6">{p.icon}</div>
                <div className="text-[10px] tracking-[0.3em] uppercase mb-3" style={{ color: '#6B6762' }}>{p.label}</div>
                <h3 className="font-display text-xl mb-4" style={{ fontWeight: 400, color: '#F0EDE8', lineHeight: 1.3 }}>{p.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#A8A49E' }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES BENTO ── */}
      <section id="usluge" className="relative py-28 lg:py-36" style={{ borderTop: '1px solid rgba(255,255,255,0.04)', zIndex: 1 }}>
        <div className="max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="mb-16 lg:mb-20 max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="divider-gold" />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#C49A45' }}>Spektar usluga</span>
            </div>
            <h2 className="font-display mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#F0EDE8' }}>
              Svaki aspekt Vašeg<br />
              <span className="gold-text" style={{ fontStyle: 'italic' }}>zdravlja i estetike.</span>
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: '#A8A49E' }}>
              Spektar tretmana pažljivo osmišljenih za svaki aspekt zdravlja i estetike Vašeg osmeha.
            </p>
          </div>

          {/* Tab selectors */}
          <div className="flex flex-wrap gap-2 mb-10">
            {services.map((s, i) => (
              <button key={i} onClick={() => setActiveService(i)}
                className="px-5 py-2.5 rounded-full text-xs tracking-wider uppercase transition-all duration-300"
                style={activeService === i
                  ? { background: 'linear-gradient(135deg, #C49A45, #B8893A)', color: '#06060A', fontWeight: 600 }
                  : { background: 'transparent', border: '1px solid rgba(255,255,255,0.08)', color: '#6B6762' }}>
                {s.badge}
              </button>
            ))}
          </div>

          {/* Active service panel */}
          {services.map((s, i) => i === activeService && (
            <div key={s.id} id={s.id} className="grid lg:grid-cols-2 gap-8 lg:gap-12 animate-fade-in">
              {/* Left — copy */}
              <div className="space-y-6">
                {s.badge2 && (
                  <span className="inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-full tracking-widest uppercase" style={{ background: 'rgba(184,137,58,0.1)', border: '1px solid rgba(184,137,58,0.2)', color: '#C49A45' }}>
                    <Star size={10} fill="currentColor" /> {s.badge2}
                  </span>
                )}
                <div className="icon-ring">{s.icon}</div>
                <h3 className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 300, color: '#F0EDE8', lineHeight: 1.25 }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#A8A49E' }}>{s.desc}</p>
                <button onClick={() => setModalOpen(true)} className="btn-gold px-7 py-3.5 rounded-full text-sm flex items-center gap-2 w-fit">
                  Zakažite tretman <ArrowRight size={15} />
                </button>
              </div>

              {/* Right — features list */}
              <div className="glass rounded-2xl p-7 lg:p-8">
                <p className="text-xs tracking-[0.3em] uppercase mb-6" style={{ color: '#6B6762' }}>Uključeno u tretman</p>
                <ul className="space-y-4">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm pb-4" style={{ borderBottom: j < s.items.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none', color: '#A8A49E' }}>
                      <CheckCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#C49A45' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ANTI-AGING TEASER ── */}
      <section className="relative py-20 lg:py-28" style={{ zIndex: 1 }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="teaser-card rounded-3xl p-10 lg:p-16">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold" />
                <span className="text-[10px] tracking-[0.4em] uppercase px-3 py-1.5 rounded-full" style={{ background: 'rgba(184,137,58,0.1)', border: '1px solid rgba(184,137,58,0.2)', color: '#C49A45' }}>
                  Uskoro · Anti-Aging
                </span>
              </div>
              <h2 className="font-display mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, color: '#F0EDE8', lineHeight: 1.2 }}>
                Lepota se ne zaustavlja<br />
                <span className="gold-text" style={{ fontStyle: 'italic' }}>na osmehu.</span>
              </h2>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#A8A49E', maxWidth: '480px' }}>
                HILDENT proširuje granice klinike. Uskoro otvaramo vrata holistički integrativne estetske medicine — anti-aging protokoli, medicinska nega kože. Sve u istom duhu apsolutne diskrecije i preciznosti.
              </p>
              <p className="text-xs mb-4" style={{ color: '#6B6762' }}>Obavestite me prvi — ekskluzivno za pacijente HILDENT-a</p>
              {teaserSent ? (
                <div className="flex items-center gap-2 text-sm" style={{ color: '#C49A45' }}>
                  <CheckCircle size={16} /> Na listi ste. Bićete obavešteni prvi.
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                  <input
                    value={teaserEmail}
                    onChange={e => setTeaserEmail(e.target.value)}
                    placeholder="vas@email.com"
                    className="input-gold flex-1 px-4 py-3 rounded-full text-sm"
                  />
                  <button onClick={() => teaserEmail && setTeaserSent(true)} className="btn-gold px-6 py-3 rounded-full text-sm flex items-center gap-2 whitespace-nowrap">
                    <Zap size={14} /> Obavestite me
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA ── */}
      <section id="kontakt" className="relative py-28 lg:py-40 overflow-hidden" style={{ zIndex: 1 }}>
        {/* Gold glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(184,137,58,0.06) 0%, transparent 65%)' }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center" style={{ zIndex: 2 }}>
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="divider-gold" />
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: '#C49A45' }}>Vaš sledeći korak</span>
            <div className="divider-gold" />
          </div>

          <h2 className="font-display mb-6" style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', fontWeight: 300, color: '#F0EDE8', lineHeight: 1.1 }}>
            Vaš sledeći korak prema<br />
            <span className="gold-text" style={{ fontStyle: 'italic' }}>savršenom osmehu</span><br />
            počinje jednim pozivom.
          </h2>

          <p className="text-base leading-relaxed mb-4 mx-auto" style={{ color: '#A8A49E', maxWidth: '540px' }}>
            Zakazivanje konsultacije je diskretno, brzo i bez obaveze. Na Hilandarskoj 10, svaki pacijent dobija punu pažnju, rezervisano vreme i prostor koji inspiriše poverenje od prvog koraka.
          </p>

          <p className="text-sm mb-12" style={{ color: '#6B6762' }}>
            Parkiranje je obezbeđeno. Vaš osmeh — zagarantovan.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button id="cta-book-btn" onClick={() => setModalOpen(true)} className="btn-gold px-10 py-4 rounded-full text-sm tracking-wide flex items-center gap-2">
              Zakažite konsultaciju <ArrowRight size={16} />
            </button>
            <a href="tel:+381653223093" className="btn-outline-gold px-10 py-4 rounded-full text-sm tracking-wide flex items-center gap-2">
              <Phone size={15} /> +381 65 32 23 093
            </a>
          </div>

          <p className="text-xs tracking-widest" style={{ color: '#3D3A36' }}>
            Hilandarska 10, Beograd · Pon–Pet 09:00–19:00 · 🚗 Rezervisano parking
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#060608', zIndex: 1, position: 'relative' }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #C49A45, #B8893A)' }}>
                  <span className="text-xs font-bold" style={{ color: '#06060A' }}>H</span>
                </div>
                <span className="font-display text-lg tracking-[0.2em]" style={{ fontWeight: 400 }}>HILDENT</span>
              </div>
              <p className="text-xs leading-relaxed mb-4" style={{ color: '#6B6762', maxWidth: '280px' }}>
                Vrhunski stomatološki standardi u službi Vašeg zdravlja i samopouzdanja. Dr. Igor Bratić i tim HILDENT-a.
              </p>
              <p className="text-xs italic" style={{ color: '#3D3A36' }}>Preciznost. Diskrecija. Savršenstvo.</p>
            </div>

            {/* Usluge */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5" style={{ color: '#C49A45' }}>Usluge</h4>
              <ul className="space-y-2.5">
                {['Estetska stomatologija', 'Implantati', 'Invisalign', 'Oralna hirurgija', 'Ortodoncija', 'Anti-Aging'].map(s => (
                  <li key={s} className="text-xs transition-colors hover:text-yellow-400 cursor-pointer" style={{ color: '#6B6762' }}>{s}</li>
                ))}
              </ul>
            </div>

            {/* Kontakt */}
            <div>
              <h4 className="text-[10px] tracking-[0.3em] uppercase mb-5" style={{ color: '#C49A45' }}>Kontakt & Lokacija</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin size={13} className="flex-shrink-0 mt-0.5" style={{ color: '#C49A45' }} />
                  <span className="text-xs leading-relaxed" style={{ color: '#6B6762' }}>Hilandarska 10<br />11000 Beograd</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone size={13} style={{ color: '#C49A45' }} />
                  <a href="tel:+381653223093" className="text-xs transition-colors hover:text-yellow-400" style={{ color: '#6B6762' }}>+381 65 32 23 093</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail size={13} style={{ color: '#C49A45' }} />
                  <a href="mailto:info@hildent.rs" className="text-xs transition-colors hover:text-yellow-400" style={{ color: '#6B6762' }}>info@hildent.rs</a>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock size={13} style={{ color: '#C49A45' }} />
                  <span className="text-xs" style={{ color: '#6B6762' }}>Pon–Pet: 09:00–19:00</span>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Car size={13} style={{ color: '#C49A45' }} />
                  <span className="text-xs" style={{ color: '#C49A45' }}>Rezervisano parking</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
            <p className="text-xs" style={{ color: '#3D3A36' }}>
              © {new Date().getFullYear()} HILDENT Stomatološka ordinacija. Sva prava zadržana.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xs transition-colors hover:text-yellow-400" style={{ color: '#3D3A36' }}>Politika privatnosti</a>
              <a href="#" className="text-xs transition-colors hover:text-yellow-400" style={{ color: '#3D3A36' }}>Uslovi korišćenja</a>
            </div>
          </div>
        </div>
      </footer>

      {/* ── BOOKING MODAL ── */}
      {modalOpen && <BookingModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
