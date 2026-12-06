import React, { useEffect, useRef, useState } from "react";
import ChatWidget from "./components/ChatWidget.jsx";
import StickyWhatsApp from "./components/StickyWhatsApp.jsx";
import ContactForm from "./components/ContactForm.jsx";
import Background from "./components/Background.jsx";
import Tilt from "./components/Tilt.jsx";
import { useReveal, useParallax, reducedMotion } from "./hooks/useFx.js";
import { SITE, PROJECTS, SERVICES, TECH, EXPERIENCE, EDUCATION, PROCESS_STEPS } from "./data.js";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

function scrollToId(id) {
  const t = document.querySelector(id);
  if (!t) return;
  const top = id === "#home" ? 0 : t.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top, behavior: reducedMotion() ? "auto" : "smooth" });
}

const Icon = ({ d, className = "w-5 h-5" }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d.map((p, i) => <path key={i} d={p} />)}
  </svg>
);
const I = {
  arrow: ["M5 12h14", "M13 6l6 6-6 6"],
  web: ["M3 5h18v14H3z", "M3 9h18", "M7 7h.01"],
  ui: ["M4 4h7v7H4z", "M13 4h7v4h-7z", "M13 10h7v10h-7z", "M4 13h7v7H4z"],
  store: ["M4 9l1.5-5h13L20 9", "M4 9v11h16V9", "M9 20v-6h6v6"],
  brand: ["M12 3l2.6 5.6 6 .7-4.4 4.1 1.2 6L12 16.5 6.6 19.4l1.2-6L3.4 9.3l6-.7z"],
  discover: ["M11 4a7 7 0 100 14 7 7 0 000-14z", "M21 21l-4.3-4.3"],
  design: ["M12 20h9", "M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"],
  build: ["M8 9l-4 3 4 3", "M16 9l4 3-4 3", "M14 5l-4 14"],
  launch: ["M5 15c-1 3-1 5-1 5s2 0 5-1", "M14 4c4 0 6 2 6 6-2 3-5 6-8 7l-5-5c1-3 4-6 7-8z", "M15 9h.01"],
  mail: ["M3 6h18v12H3z", "M3 7l9 7 9-7"],
  phone: ["M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"],
  pin: ["M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z", "M12 12a2 2 0 100-4 2 2 0 000 4z"],
  down: ["M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2", "M7 10l5 5 5-5", "M12 15V3"],
  heart: ["M12 20s-7-4.4-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.6-7 10-7 10z"],
};
const SERVICE_ICONS = [I.web, I.ui, I.store, I.brand];
const PROCESS_ICONS = [I.discover, I.design, I.build, I.launch];

/* ---------------- Header ---------------- */
function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  const go = (href) => (e) => { e.preventDefault(); setOpen(false); scrollToId(href); };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${solid || open ? "bg-void/70 backdrop-blur-xl border-b border-white/10" : ""}`}>
      <nav aria-label="Main" className="max-w-6xl mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between">
        <a href="#home" onClick={go("#home")} className="flex items-center gap-3" aria-label="Raja Salman Nadeem, back to top">
          <span className="grid place-items-center w-10 h-10 rounded-xl border border-glow/60 text-glow font-semibold text-sm shadow-[0_0_20px_rgba(244,114,182,.3)]">RSN</span>
          <span className="leading-tight hidden sm:block">
            <span className="block font-semibold tracking-wide text-[0.95rem]">RAJA SALMAN</span>
            <span className="block text-[0.68rem] text-mist tracking-[0.18em]">DESIGNER · DEVELOPER</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-[0.82rem] text-mist">
          {NAV_LINKS.map((l) => (
            <li key={l.href}><a href={l.href} onClick={go(l.href)} className="ulink hover:text-chalk">{l.label}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" onClick={go("#contact")} className="btn btn--line !py-2.5 !px-5 !text-[0.82rem] hidden sm:inline-flex">Let's connect</a>
          <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}
            className="lg:hidden grid place-items-center w-11 h-11 rounded-xl border border-white/20">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-void/90 backdrop-blur-xl">
          <ul className="px-6 py-5 flex flex-col text-lg">
            {NAV_LINKS.map((l) => (<li key={l.href}><a href={l.href} onClick={go(l.href)} className="block py-2.5">{l.label}</a></li>))}
            <li className="pt-3"><a href="#contact" onClick={go("#contact")} className="btn btn--solid w-full">Let's connect</a></li>
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero (3D scene) ---------------- */
function Hero() {
  const scene = useRef(null);
  useParallax(scene);
  const lines = [
    ["I", "design", "and", "build"],
    ["digital", "products"],
    ["that", "feel", "like"],
  ];
  let i = 0;

  return (
    <section id="home" className="relative pt-28 pb-16 lg:pt-32 lg:pb-24 min-h-[100svh] flex items-center">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 w-full grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-6 items-center">
        <div>
          <p lang="ur" className="font-urdu text-lilac text-xl mb-2 fade-in leading-[2.1]" style={{ "--d": "100ms" }}>السلام علیکم</p>
          <h1 className="words font-light text-[2.5rem] sm:text-6xl lg:text-[4.2rem] leading-[1.08] tracking-tight" aria-label="I design and build digital products that feel like the future.">
            <span aria-hidden="true">
              {lines.map((line, li) => (
                <span key={li} className="block">
                  {line.map((w) => (
                    <span key={w + i} className="w mr-[.28em]"><span style={{ "--i": i++ }}>{w}</span></span>
                  ))}
                </span>
              ))}
              <span className="block">
                <span className="w mr-[.28em]"><span style={{ "--i": i++ }} className="serif-i text-[1.12em]">the</span></span>
                <span className="w"><span style={{ "--i": i++ }} className="serif-i text-[1.12em]">future.</span></span>
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-md text-mist text-[1.02rem] leading-relaxed fade-in" style={{ "--d": "1100ms" }}>
            UI/UX designer and full-stack developer from Karachi. I turn ideas into fast, clear websites and apps for schools, shops and growing businesses.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 fade-in" style={{ "--d": "1250ms" }}>
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToId("#work"); }} className="btn btn--solid">
              View my work <Icon d={I.arrow} className="w-4 h-4" />
            </a>
            <a href={SITE.cv} download="Raja_Salman_Nadeem_CV.pdf" className="btn btn--line">
              <Icon d={I.down} className="w-4 h-4" /> Download CV
            </a>
          </div>

          <p className="mt-8 flex items-center gap-3 text-sm text-mist fade-in" style={{ "--d": "1400ms" }}>
            <span className="dot-live" aria-hidden="true" />
            <span><span className="text-chalk font-medium">Available for projects.</span> Tell me what you want to build.</span>
          </p>
        </div>

        <div className="scene-wrap fade-in" style={{ "--d": "500ms" }}>
          <div className="orb-halo2d" aria-hidden="true" />
          <div ref={scene} className="scene">
            <div className="layer orb-glow" style={{ "--z": "-40px", "--px": 10, "--py": 8 }} />

            <div className="layer inset-0" style={{ "--z": "0px", "--px": 0, "--py": 0 }}>
              <div className="ring r1" /><div className="ring r2" /><div className="ring r3" />
            </div>

            <div className="layer photo-disc" style={{ "--z": "30px", "--px": 22, "--py": 16 }}>
              <div className="photo-in">
                <span className="absolute inset-0 grid place-items-center text-6xl font-light text-white/40" aria-hidden="true">RSN</span>
                <img src={SITE.photo} alt="Raja Salman Nadeem" width="560" height="560" fetchpriority="high" className="relative"
                  onError={(e) => { e.currentTarget.style.display = "none"; }} />
              </div>
            </div>

            <div className="layer right-[-2%] top-[2%] w-[44%]" style={{ "--z": "110px", "--px": 36, "--py": 26 }}>
              <div className="glass chip3d float" style={{ "--fd": "0s" }}>
                <b>Designing</b>
                with purpose and empathy <Icon d={I.heart} className="inline w-3.5 h-3.5 text-glow ml-1 -mt-0.5" />
              </div>
            </div>

            <div className="layer left-[-3%] bottom-[10%] w-[40%]" style={{ "--z": "130px", "--px": 44, "--py": 30 }}>
              <div className="glass chip3d float" style={{ "--fd": "-2s" }}>
                <b>Experience</b>
                3+ years building websites and apps
              </div>
            </div>

            <div className="layer right-[-3%] bottom-[2%] w-[46%] hidden sm:block" style={{ "--z": "90px", "--px": 30, "--py": 22 }}>
              <div className="glass chip3d float" style={{ "--fd": "-4s" }}>
                <b>Focus areas</b>
                Web apps · Interface design · Flutter apps · Online stores
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Work ---------------- */
function Work() {
  return (
    <section id="work" className="py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="rv flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-glow text-sm tracking-widest mb-3">Featured projects</p>
            <h2 className="h2">Building impact through <span className="serif-i">real</span> solutions.</h2>
          </div>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="ulink text-sm text-mist hover:text-chalk">All code on GitHub</a>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((p, i) => (
            <div key={p.title} className="rv" style={{ "--d": `${(i % 2) * 120}ms` }}>
              <Tilt className="glass p-4 sm:p-5 h-full">
                <img src={p.image} alt={`${p.title} preview`} loading="lazy" width="640" height="400" className="proj-img" />
                <div className="pop mt-5 px-1 pb-1">
                  <p className="text-[0.78rem] text-glow">{p.kind}</p>
                  <h3 className="text-xl sm:text-2xl font-medium mt-1 leading-snug">{p.title}</h3>
                  <p className="text-mist text-[0.93rem] mt-2 leading-relaxed">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{p.tags.slice(0, 4).map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="flex gap-5 text-sm">
                      {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="ulink">Live site</a>}
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="ulink">Source code</a>
                    </div>
                    <a href={p.live || p.code} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.title}`}>
                      <span className="arrow-btn"><Icon d={I.arrow} className="w-4 h-4" /></span>
                    </a>
                  </div>
                </div>
              </Tilt>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services + 3D tech ring ---------------- */
function Services() {
  return (
    <section id="services" className="py-12 lg:py-20">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="glass rv p-6 sm:p-10 overflow-hidden">
          <div className="grid lg:grid-cols-[0.8fr_1.6fr] gap-10 items-start">
            <div>
              <p className="text-glow text-sm tracking-widest mb-3">Services</p>
              <h2 className="h2">End-to-end <span className="serif-i">digital</span> solutions for your goals.</h2>
              <div className="planet mt-10 float" aria-hidden="true" />
            </div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-9">
              {SERVICES.map((s, i) => (
                <div key={s.title} className="flex gap-4">
                  <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-glow/50 text-glow bg-glow/10 shadow-[0_0_24px_rgba(244,114,182,.25)]">
                    <Icon d={SERVICE_ICONS[i]} />
                  </span>
                  <div>
                    <h3 className="font-medium">{s.title}</h3>
                    <p className="text-mist text-[0.9rem] mt-1.5 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rv mt-14 text-center">
          <p className="text-glow text-sm tracking-widest">Tools I use every day</p>
          <div className="carousel mt-4" role="img" aria-label={`Technologies: ${TECH.join(", ")}`}>
            <div className="carousel-in" aria-hidden="true">
              {TECH.map((t, i) => (<div key={t} className="carousel-item" style={{ "--i": i }}>{t}</div>))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  return (
    <section id="process" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="glass p-6 sm:p-10">
          <p className="text-glow text-sm tracking-widest mb-3">My process</p>
          <h2 className="h2 max-w-xl">A clear, <span className="serif-i">human-centred</span> way to ship a project.</h2>

          <div className="proc mt-14">
            <div className="proc-line" aria-hidden="true"><i /></div>
            <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {PROCESS_STEPS.map((s, i) => (
                <li key={s.num}>
                  <span className="node"><Icon d={PROCESS_ICONS[i]} /></span>
                  <p className="mt-5 text-glow text-sm font-medium tabular-nums">{s.num}</p>
                  <h3 className="text-lg font-medium">{s.title}</h3>
                  <p className="text-mist text-[0.9rem] mt-2 leading-relaxed max-w-[16rem]">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About + Journey ---------------- */
function TimelineItem({ when, title, where, desc }) {
  return (
    <li className="tl-item">
      <p className="text-glow text-sm">{when}</p>
      <h3 className="font-medium mt-1 leading-snug">{title}</h3>
      <p className="text-mist text-sm">{where}</p>
      <p className="mt-2 text-[0.9rem] text-chalk/75 max-w-md leading-relaxed">{desc}</p>
    </li>
  );
}

function About() {
  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="rv grid lg:grid-cols-2 gap-8 lg:gap-16 items-end">
          <h2 className="h2">Designer's eye, <span className="serif-i">developer's</span> hands.</h2>
          <p className="text-mist leading-relaxed max-w-lg">
            I design screens in Figma and then build them myself in Django, React or Flutter, so what you approve is what gets shipped.
            I care about the parts people never see: load times, clean data, and forms that actually reach you.
            Based in {SITE.location}, studying BS Data Science at DHA Suffa University.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          <div className="glass rv p-6 sm:p-8">
            <h3 className="text-xl font-medium mb-7">Experience</h3>
            <ol className="tl">{EXPERIENCE.map((e) => <TimelineItem key={e.title + e.when} {...e} />)}</ol>
          </div>
          <div className="glass rv p-6 sm:p-8" style={{ "--d": "120ms" }}>
            <h3 className="text-xl font-medium mb-7">Education</h3>
            <ol className="tl">{EDUCATION.map((e) => <TimelineItem key={e.title} {...e} />)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE.email); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { window.location.href = `mailto:${SITE.email}`; }
  };
  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        <div className="glass rv p-6 sm:p-10 grid lg:grid-cols-[0.55fr_0.9fr_1.2fr] gap-10 items-center">
          <div className="window-art hidden lg:block" aria-hidden="true"><i className="moon" /><i className="m1" /><i className="m2" /></div>

          <div>
            <p className="text-glow text-sm tracking-widest mb-3">Have a project in mind?</p>
            <h2 className="h2">Let's build something <span className="serif-i">meaningful</span> together.</h2>
            <ul className="mt-8 space-y-4 text-[0.95rem]">
              <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Icon d={I.mail} className="w-5 h-5 text-glow shrink-0" />
                <a href={`mailto:${SITE.email}`} className="ulink break-all">{SITE.email}</a>
                <button onClick={copy} className="text-xs border border-white/20 rounded-full px-2.5 py-0.5 hover:border-glow hover:text-glow transition-colors" aria-live="polite">{copied ? "Copied" : "Copy"}</button>
              </li>
              <li className="flex items-center gap-3">
                <Icon d={I.phone} className="w-5 h-5 text-glow shrink-0" />
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="ulink">{SITE.phone} (WhatsApp)</a>
              </li>
              <li className="flex items-center gap-3"><Icon d={I.pin} className="w-5 h-5 text-glow shrink-0" /><span>{SITE.location}</span></li>
            </ul>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="pb-10 pt-6">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-sm text-mist">
        <p>© {new Date().getFullYear()} {SITE.name}. Made in Karachi.</p>
        <p className="flex items-center gap-6">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="ulink hover:text-chalk">GitHub</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="ulink hover:text-chalk">LinkedIn</a>
          <button onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion() ? "auto" : "smooth" })} className="ulink hover:text-chalk">Back to top</button>
        </p>
      </div>
    </footer>
  );
}

function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none" aria-hidden="true">
      <div ref={ref} className="h-full origin-left bg-gradient-to-r from-glow to-violet" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen relative">
      <Background />
      <ScrollProgress />
      <Header />
      <main className="relative z-[1]">
        <Hero />
        <Work />
        <Services />
        <Process />
        <About />
        <Contact />
      </main>
      <div className="relative z-[1]"><Footer /></div>
      <StickyWhatsApp />
      <ChatWidget />
    </div>
  );
}
