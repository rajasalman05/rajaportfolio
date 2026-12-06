import React, { useEffect, useRef, useState } from "react";
import ChatWidget from "./components/ChatWidget.jsx";
import StickyWhatsApp from "./components/StickyWhatsApp.jsx";
import ContactForm from "./components/ContactForm.jsx";
import { SITE, PROJECTS, SERVICES, TOOLBOX, EXPERIENCE, EDUCATION, PROCESS_STEPS } from "./data.js";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

const NAV_OFFSET = 80;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function smoothScrollTo(id) {
  const target = document.querySelector(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - (id === "#home" ? 0 : NAV_OFFSET);
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/* ---------------- Scroll progress ---------------- */
function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none" aria-hidden="true">
      <div ref={ref} className="h-full bg-marigold origin-left" style={{ transform: "scaleX(0)" }} />
    </div>
  );
}

/* ---------------- Karachi clock ---------------- */
function KarachiTime({ className = "" }) {
  const fmt = () =>
    new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Karachi", hour: "numeric", minute: "2-digit" }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 20000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className}>
      Karachi, <time className="tabular-nums">{time}</time>
    </span>
  );
}

/* ---------------- Header ---------------- */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (href) => (e) => {
    e.preventDefault();
    setOpen(false);
    smoothScrollTo(href);
  };

  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-harbour/90 backdrop-blur-md" : ""}`}>
      <nav aria-label="Main" className="max-w-6xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
        <a href="#home" onClick={go("#home")} className="flex items-center gap-3" aria-label="Raja Salman Nadeem, back to top">
          <span className="grid place-items-center h-10 px-3 rounded-lg bg-marigold text-harbour font-extrabold tracking-tight">RSN</span>
          <span className="hidden sm:block font-bold">Raja Salman Nadeem</span>
        </a>

        <ul className="hidden md:flex items-center gap-9 text-[0.95rem]">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={go(l.href)} className="ulink text-mist hover:text-chalk">{l.label}</a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <KarachiTime className="hidden lg:block text-sm text-mist" />
          <a href="#contact" onClick={go("#contact")} className="btn btn--solid !py-2.5 !px-5 !text-sm hidden md:inline-flex">
            Start a project
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden grid place-items-center w-11 h-11 rounded-lg border-2 border-chalk/30"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-chalk/10">
          <ul className="px-6 py-5 flex flex-col gap-1 text-xl font-bold">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go(l.href)} className="block py-2">{l.label}</a>
              </li>
            ))}
            <li className="pt-3">
              <a href="#contact" onClick={go("#contact")} className="btn btn--solid w-full">Start a project</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Badge() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
      <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
      <g className="spin-slow" style={{ transformOrigin: "100px 100px" }}>
        <text fill="#0A1F44" fontSize="16" fontWeight="800">
          <textPath href="#circ" textLength="486" lengthAdjust="spacing">Full-stack developer · UI/UX designer · Data science · </textPath>
        </text>
      </g>
    </svg>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-24 lg:pt-28 lg:pb-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[1.25fr_0.75fr] gap-14 lg:gap-8 items-center">
        <div>
          <p lang="ur" dir="rtl" className="font-urdu text-marigold text-2xl sm:text-3xl leading-[2.2] fade-in text-right lg:text-left" style={{ "--d": "100ms" }}>
            السلام علیکم
          </p>

          <h1 className="display hero-name mt-1" aria-label="Raja Salman Nadeem">
            <span className="line" aria-hidden="true"><span style={{ "--i": 0 }}>Raja</span></span>
            <span className="line" aria-hidden="true"><span style={{ "--i": 1 }} className="text-marigold">Salman</span></span>
            <span className="line" aria-hidden="true"><span style={{ "--i": 2 }}>Nadeem</span></span>
          </h1>

          <p className="mt-9 max-w-xl text-xl sm:text-2xl leading-snug text-chalk fade-in" style={{ "--d": "800ms" }}>
            I build websites, apps and interfaces for schools, shops and small businesses in Karachi and beyond.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 fade-in" style={{ "--d": "950ms" }}>
            <a href="#contact" onClick={(e) => { e.preventDefault(); smoothScrollTo("#contact"); }} className="btn btn--solid">
              Start a project
            </a>
            <a href={SITE.cv} download="Raja_Salman_Nadeem_CV.pdf" className="btn btn--line">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" /></svg>
              Download CV
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[22rem] lg:max-w-none fade-in" style={{ "--d": "500ms" }}>
          <div className="arch aspect-[4/5] relative">
            <span className="absolute inset-0 grid place-items-center font-extrabold text-harbour text-7xl" aria-hidden="true">RSN</span>
            <img
              src={SITE.photo}
              alt="Raja Salman Nadeem"
              width="560" height="700"
              fetchpriority="high"
              className="relative w-full h-full object-cover object-top"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
          <div className="absolute -left-3 sm:-left-8 bottom-6 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-marigold border-[3px] border-chalk grid place-items-center">
            <div className="absolute inset-1"><Badge /></div>
            <span className="relative font-extrabold text-harbour text-3xl leading-none">RSN</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */
function About() {
  const rows = [
    ["Based in", "Karachi, Pakistan"],
    ["Studying", "BS Data Science at DHA Suffa University, 2026 to 2030"],
    ["Teaching", "Web design and IT, as an instructor"],
    ["Works on", "Django web apps, Figma interfaces and Flutter apps"],
  ];
  return (
    <section id="about" className="bg-deep py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-24">
        <div>
          <h2 className="h2">Designer's eye, developer's hands.</h2>
          <p className="mt-7 text-lg text-mist max-w-[34rem]">
            I design the screens in Figma and then build them myself in Django, React or Flutter, so what you approve is
            what gets shipped. I care about the parts people never see: load times, clean data, and forms that actually
            reach you.
          </p>
          <p className="mt-4 text-lg text-mist max-w-[34rem]">
            Lately that means learning platforms, service-delivery apps and the small business tools that save someone a
            few hours of spreadsheet work every week.
          </p>
        </div>

        <dl className="self-center">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] sm:grid-cols-[8rem_1fr] gap-4 py-5 border-t border-chalk/15 last:border-b">
              <dt className="text-mist">{k}</dt>
              <dd className="font-semibold text-lg leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-8 mt-24">
        <h2 className="h2">What I can build for you</h2>
        <div className="mt-12">
          {SERVICES.map((s) => (
            <div key={s.title} className="svc">
              <h3>{s.title}</h3>
              <p className="text-mist text-lg max-w-md">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Work ---------------- */
function Work() {
  const [hover, setHover] = useState(-1);
  const prev = useRef(null);
  const canHover = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const onMove = (e) => {
    if (!canHover || !prev.current) return;
    prev.current.style.left = `${e.clientX + 190}px`;
    prev.current.style.top = `${e.clientY}px`;
  };

  return (
    <section id="work" className="on-marigold bg-marigold text-harbour py-24 lg:py-32" onMouseMove={onMove} onMouseLeave={() => setHover(-1)}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="h2">Things I've built</h2>
        <p className="mt-5 text-lg max-w-lg font-medium">
          Real projects for education, services and retail, from the database to the interface.
        </p>

        <ul className="mt-14">
          {PROJECTS.map((p, i) => {
            const main = p.live || p.code;
            return (
              <li key={p.title} className="work-row" onMouseEnter={() => setHover(i)}>
                <div>
                  <a href={main} target="_blank" rel="noopener noreferrer" className="work-title">{p.title}</a>
                  <p className="mt-3 font-semibold">{p.kind}</p>
                  <p className="mt-2 max-w-xl text-[1.05rem] leading-relaxed">{p.desc}</p>
                  <p className="mt-3 text-sm font-semibold">{p.tags.join(", ")}</p>
                </div>
                <div className="flex flex-col gap-4 lg:items-end">
                  <img src={p.image} alt={`${p.title} preview`} loading="lazy" width="440" height="275" className="work-thumb lg:hidden" />
                  <div className="flex gap-6 font-bold">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="ulink">Live site</a>
                    )}
                    <a href={p.code} target="_blank" rel="noopener noreferrer" className="ulink">Source code</a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div ref={prev} className={`work-preview hidden lg:block ${hover >= 0 ? "is-on" : ""}`} aria-hidden="true">
        {hover >= 0 && <img src={PROJECTS[hover].image} alt="" />}
      </div>
    </section>
  );
}

/* ---------------- Journey ---------------- */
function TimelineItem({ when, title, where, desc }) {
  return (
    <li className="tl-item">
      <p className="text-marigold font-bold">{when}</p>
      <h3 className="text-xl font-bold mt-1 leading-snug">{title}</h3>
      <p className="text-mist">{where}</p>
      <p className="mt-2 text-chalk/85 max-w-md">{desc}</p>
    </li>
  );
}

function Journey() {
  return (
    <section id="journey" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="h2">Where I've worked and studied</h2>

        <div className="mt-14 grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-extrabold mb-8">Experience</h3>
            <ol className="tl">
              {EXPERIENCE.map((e) => <TimelineItem key={e.title + e.when} {...e} />)}
            </ol>
          </div>
          <div>
            <h3 className="text-2xl font-extrabold mb-8">Education</h3>
            <ol className="tl">
              {EDUCATION.map((e) => <TimelineItem key={e.title} {...e} />)}
            </ol>
          </div>
        </div>

        <div className="mt-24">
          <h2 className="h2">Toolbox</h2>
          <dl className="mt-10">
            {TOOLBOX.map((t) => (
              <div key={t.label} className="grid md:grid-cols-[10rem_1fr] gap-2 md:gap-10 py-6 border-t border-chalk/15 last:border-b">
                <dt className="font-extrabold text-marigold text-xl">{t.label}</dt>
                <dd className="text-xl sm:text-2xl leading-snug max-w-3xl">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  return (
    <section id="process" className="bg-deep py-24 lg:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="h2">How a project runs</h2>
        <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
          {PROCESS_STEPS.map((s) => (
            <li key={s.num}>
              <span className="text-5xl font-extrabold text-marigold tabular-nums leading-none">{s.num}</span>
              <h3 className="text-xl font-bold mt-4">{s.title}</h3>
              <p className="text-mist mt-2">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-16 lg:gap-24">
        <div>
          <h2 className="h2">Tell me what you want to build.</h2>
          <p className="mt-6 text-lg text-mist max-w-md">I reply within a day, usually sooner. A few lines about the project is enough to start.</p>

          <div className="mt-10 space-y-6">
            <div>
              <p className="text-mist text-sm">Email</p>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                <a href={`mailto:${SITE.email}`} className="ulink text-xl sm:text-2xl font-bold break-all">{SITE.email}</a>
                <button onClick={copy} className="text-sm font-semibold border-2 border-chalk/30 rounded-full px-3 py-1 hover:border-marigold hover:text-marigold transition-colors" aria-live="polite">
                  {copied ? "Email copied" : "Copy"}
                </button>
              </div>
            </div>
            <div>
              <p className="text-mist text-sm">WhatsApp</p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="ulink text-xl sm:text-2xl font-bold mt-1 inline-block">{SITE.phone}</a>
            </div>
            <div>
              <p className="text-mist text-sm">Elsewhere</p>
              <p className="mt-1 text-xl font-bold flex gap-6">
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="ulink">GitHub</a>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="ulink">LinkedIn</a>
              </p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="bg-deep py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-mist text-sm">
        <p>© {new Date().getFullYear()} {SITE.name}. Made in Karachi.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
          className="ulink hover:text-chalk"
        >
          Back to top
        </button>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Journey />
        <Process />
        <Contact />
      </main>
      <Footer />
      <StickyWhatsApp />
      <ChatWidget />
    </div>
  );
}
