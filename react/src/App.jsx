import React, { useEffect, useRef, useState } from "react";
import ChatWidget from "./components/ChatWidget.jsx";
import Reveal from "./components/Reveal.jsx";
import StickyWhatsApp from "./components/StickyWhatsApp.jsx";
import ContactForm from "./components/ContactForm.jsx";
import { useReveal } from "./hooks/useReveal.js";
import { SITE, ROLES, STATS, MARQUEE, PROJECTS, FILTERS, SKILLS, EXPERIENCE, EDUCATION, PROCESS_STEPS } from "./data.js";

const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Journey" },
  { href: "#process", label: "Process" },
];

const NAV_OFFSET = 84;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function smoothScrollTo(id) {
  const target = document.querySelector(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

/* ---------------- Scroll progress bar ---------------- */
function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrollableHeight = h.scrollHeight - h.clientHeight;
      setWidth(scrollableHeight > 0 ? (h.scrollTop / scrollableHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(width)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Page scroll progress"
      className="fixed top-0 left-0 h-[2px] bg-grad-primary z-[60] transition-all duration-75"
      style={{ width: `${width}%` }}
    />
  );
}

/* ---------------- Navbar ---------------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    if (menuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const go = (href) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    smoothScrollTo(href);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
      <nav
        aria-label="Main Navigation"
        className={`max-w-6xl mx-auto flex items-center justify-between px-6 lg:px-8 transition-all duration-300 ${
          scrolled ? "navbar-scrolled py-3.5" : "py-5"
        }`}
      >
        <a href="#home" onClick={go("#home")} className="flex items-center gap-2.5 group">
          <span className="grid place-items-center w-9 h-9 rounded-xl bg-grad-primary text-ink font-display font-bold text-sm shadow-glow-teal group-hover:scale-105 transition-transform duration-300">
            RSN
          </span>
          <span className="font-display font-semibold tracking-tight text-fg hidden sm:block">
            Raja Salman Nadeem
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-fg-dim">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={go(link.href)} className="nav-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={go("#contact")}
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-fg hover:border-brand-teal/60 hover:text-brand-teal hover:shadow-glow-teal transition-all duration-300"
        >
          Let's talk
        </a>

        <button
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden grid place-items-center w-10 h-10 rounded-lg border border-white/10 text-fg focus:outline-none focus:ring-2 focus:ring-brand-teal"
        >
          {menuOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" /></svg>
          )}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur border-t border-white/8">
          <ul className="flex flex-col px-6 py-4 gap-4 text-sm text-fg-dim">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={go(link.href)} className="block py-1 hover:text-brand-teal transition-colors">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" onClick={go("#contact")} className="block py-1 text-brand-teal">
                Let's talk →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------------- Animated counter ---------------- */
function Counter({ target, suffix = "+" }) {
  const { ref, visible } = useReveal();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion()) { setValue(target); return; }

    const duration = 1400;
    const start = performance.now();
    let frame;

    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [visible, target]);

  return (
    <span ref={ref} className="counter">
      {value}{suffix}
    </span>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (prefersReducedMotion()) { 
      setTyped(ROLES[0]); 
      return; 
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId = null;

    const TYPE_SPEED = 65;
    const DELETE_SPEED = 35;
    const HOLD = 1400;

    const tick = () => {
      const current = ROLES[roleIndex];
      
      if (!deleting) {
        charIndex++;
        setTyped(current.slice(0, charIndex));
        if (charIndex === current.length) {
          deleting = true;
          timeoutId = setTimeout(tick, HOLD);
          return;
        }
        timeoutId = setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        setTyped(current.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
        }
        timeoutId = setTimeout(tick, DELETE_SPEED);
      }
    };

    tick();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="home" className="relative overflow-hidden pt-40 pb-28 lg:pt-48 lg:pb-36">
      <div className="glow-orb glow-orb--teal" aria-hidden="true" />
      <div className="glow-orb glow-orb--magenta" aria-hidden="true" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-[1.15fr_0.85fr] gap-16 items-center">
        <Reveal type="up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-4 py-1.5 text-xs text-fg-dim mb-7">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-teal opacity-60" />
              <span className="relative inline-flex rounded-full w-2 h-2 bg-brand-teal" />
            </span>
            Available for freelance work
          </div>

          <p className="text-fg-dim text-base sm:text-lg mb-3">Full-stack development &amp; interface design</p>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
            <span className="bg-grad-primary bg-clip-text text-transparent">Raja Salman Nadeem</span>
          </h1>

          <p className="mt-5 text-lg sm:text-xl text-fg-dim h-8">
            I work as a <span className="text-fg font-medium">{typed}</span>
            <span className="typed-cursor" aria-hidden="true">|</span>
          </p>

          <p className="mt-6 max-w-lg text-fg-dim leading-relaxed">
            I craft visually striking interfaces, custom graphic branding and scalable web applications, powered by
            intelligent, data-driven systems. Recent work spans learning platforms, mobile apps and online stores.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); smoothScrollTo("#projects"); }}
              className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-grad-primary text-ink font-semibold px-7 py-3.5 text-sm shadow-glow-teal hover:shadow-[0_0_55px_-6px_rgba(45,212,196,.6)] transition-all duration-300"
            >
              View my work
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); smoothScrollTo("#contact"); }}
              className="btn-magnetic inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-fg hover:border-brand-magenta/60 hover:text-brand-magenta hover:shadow-glow-magenta transition-all duration-300"
            >
              Start a project
            </a>
            <a
              href={SITE.cv}
              download="Raja_Salman_Nadeem_CV.pdf"
              className="btn-magnetic inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium text-fg-dim hover:text-brand-teal transition-colors duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5 5-5M12 15V3" /></svg>
              Download CV
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 max-w-sm gap-6 border-t border-white/8 pt-8">
            {STATS.map((st) => (
              <div key={st.label}>
                <p className="font-display text-2xl font-semibold text-fg"><Counter target={st.target} suffix={st.suffix} /></p>
                <p className="text-xs text-fg-faint mt-1">{st.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal type="fade" delay={150} className="relative mx-auto w-full max-w-sm aspect-square">
          <div className="hero-ring absolute inset-0 rounded-full" aria-hidden="true" />
          <div className="absolute inset-[14%] rounded-full bg-surface border border-white/10 grid place-items-center overflow-hidden shadow-2xl">
            <span className="absolute font-display text-6xl font-semibold bg-grad-accent bg-clip-text text-transparent" aria-hidden="true">RSN</span>
            <img
              src={SITE.photo}
              alt="Raja Salman Nadeem"
              width="400" height="400"
              fetchpriority="high"
              className="relative w-full h-full object-cover object-top"
              onError={(e) => { e.currentTarget.style.display = "none"; }}
            />
          </div>
          <div className="float-badge float-badge--1 hidden sm:flex" style={{ top: "6%", left: "-8%" }}>Python</div>
          <div className="float-badge float-badge--2 hidden sm:flex" style={{ bottom: "12%", left: "-10%" }}>Django</div>
          <div className="float-badge float-badge--3 hidden sm:flex" style={{ top: "38%", right: "-12%" }}>Figma</div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- About / Services ---------------- */
function ServiceCard({ icon, title, desc, span }) {
  return (
    <div className={`service-card ${span ? "sm:col-span-2" : ""}`}>
      <div className="service-icon" aria-hidden="true">{icon}</div>
      <h3 className="font-display font-semibold text-lg mt-4">{title}</h3>
      <p className="text-sm text-fg-dim mt-2 leading-relaxed">{desc}</p>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-28 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
        <Reveal type="up">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">What I do</h2>
          <p className="mt-5 text-fg-dim leading-relaxed max-w-md">
            I'm a full-stack developer and designer focused on building complete products — not just screens or
            endpoints. Most projects start on a whiteboard, move through Figma, and end up as a Django or Flutter
            app running in production. I care about the parts users never see: load times, clean data models, and
            forms that actually work.
          </p>
          <p className="mt-4 text-fg-dim leading-relaxed max-w-md">
            Lately I've been building learning platforms, service-delivery apps, and the kind of small business
            tools that save someone an afternoon of spreadsheet work every week.
          </p>
          <dl className="mt-8 grid grid-cols-1 gap-3 text-sm max-w-md">
            <div className="fact"><dt>Based in</dt><dd>{SITE.location}</dd></div>
            <div className="fact"><dt>Studying</dt><dd>BS Data Science, DHA Suffa University</dd></div>
            <div className="fact"><dt>Focus</dt><dd>Full-stack web · UI/UX · AI</dd></div>
          </dl>
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); smoothScrollTo("#contact"); }}
            className="mt-8 inline-flex items-center gap-2 text-brand-teal text-sm font-medium link-underline"
          >
            Work with me
          </a>
        </Reveal>

        <Reveal type="up" delay={120} className="grid sm:grid-cols-2 gap-5">
          <ServiceCard
            span
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" /></svg>}
            title="Web Development"
            desc="Django and React applications built for speed, clean data models, and easy maintenance — from first commit to deployment."
          />
          <ServiceCard
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62" /></svg>}
            title="UI/UX Design"
            desc="Interfaces designed in Figma with real content, then built to match — no gap between the mockup and the shipped product."
          />
          <ServiceCard
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.836l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75" /></svg>}
            title="E-commerce Solutions"
            desc="Storefronts, checkout flows, and inventory dashboards that hold up under real traffic and real orders."
          />
          <ServiceCard
            span
            icon={<svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128M9.53 16.122L15 6.75" /></svg>}
            title="Brand Identity"
            desc="Logos, color systems, and type scales that carry through consistently from a business card to a full web app."
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Tech marquee ---------------- */
function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="marquee border-t border-white/6 py-5" aria-hidden="true">
      <div className="marquee__track">
        {items.map((t, i) => (
          <span key={i} className="marquee__item">{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Skills ---------------- */
function SkillBar({ name, level, visible, i }) {
  return (
    <li>
      <div className="flex justify-between text-sm mb-1.5">
        <span className="text-fg">{name}</span>
        <span className="font-mono text-xs text-fg-faint">{level}%</span>
      </div>
      <div className="skill-track" role="img" aria-label={`${name} ${level} percent`}>
        <div
          className="skill-fill"
          style={{ width: visible ? `${level}%` : "0%", transitionDelay: `${i * 60}ms` }}
        />
      </div>
    </li>
  );
}

function SkillGroup({ label, color, items, delay }) {
  const { ref, visible } = useReveal();
  return (
    <Reveal type="up" delay={delay}>
      <h3 className="text-xs font-mono uppercase tracking-wider mb-6" style={{ color }}>{label}</h3>
      <ul ref={ref} className="space-y-5">
        {items.map(([name, level], i) => (
          <SkillBar key={name} name={name} level={level} visible={visible} i={i} />
        ))}
      </ul>
    </Reveal>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-28 border-t border-white/6 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal type="up"><h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Tools &amp; technologies</h2></Reveal>
        <Reveal type="up" delay={80}><p className="mt-4 text-fg-dim max-w-lg">What I reach for most, split between coding and the professional side of a project.</p></Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-x-16 gap-y-12">
          <SkillGroup label="Coding" color="#2dd4c4" delay={0} items={SKILLS.Coding} />
          <SkillGroup label="Professional" color="#e23fd1" delay={120} items={SKILLS.Professional} />
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience & education ---------------- */
function TimelineItem({ when, title, where, desc, tags, i }) {
  return (
    <Reveal type="up" delay={i * 70} as="li" className="timeline__item">
      <span className="timeline__dot" aria-hidden="true" />
      <p className="font-mono text-xs text-brand-teal">{when}</p>
      <h3 className="font-display font-semibold text-lg mt-1">{title}</h3>
      <p className="text-sm text-fg-faint">{where}</p>
      <p className="text-sm text-fg-dim mt-3 leading-relaxed">{desc}</p>
      {tags && (
        <ul className="flex flex-wrap gap-2 mt-3">
          {tags.map((t) => <li key={t} className="tag">{t}</li>)}
        </ul>
      )}
    </Reveal>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-28 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal type="up"><h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Experience &amp; education</h2></Reveal>
        <Reveal type="up" delay={80}><p className="mt-4 text-fg-dim max-w-lg">Freelancing and teaching since 2024, now studying data science alongside.</p></Reveal>

        <div className="mt-14 grid lg:grid-cols-2 gap-14">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider mb-8 text-brand-teal">Experience</h3>
            <ol className="timeline">
              {EXPERIENCE.map((e, i) => <TimelineItem key={e.title + e.when} {...e} i={i} />)}
            </ol>
          </div>
          <div>
            <h3 className="text-xs font-mono uppercase tracking-wider mb-8 text-brand-magenta">Education</h3>
            <ol className="timeline timeline--magenta">
              {EDUCATION.map((e, i) => <TimelineItem key={e.title} {...e} i={i} />)}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
function ProjectCard({ project, i }) {
  const ref = useRef(null);
  const canTilt = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !prefersReducedMotion();

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (canTilt) {
      const rx = ((y / r.height) - 0.5) * -6;
      const ry = ((x / r.width) - 0.5) * 6;
      el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <Reveal type="up" delay={(i % 2) * 90} as="article">
      <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className="pcard">
        <div className="pcard__media">
          <img src={project.image} alt={`${project.title} preview`} loading="lazy" width="900" height="560" />
          <span className="pcard__cat" style={{ color: project.color }}>{project.category}</span>
        </div>
        <div className="p-6">
          <h3 className="font-display text-xl font-semibold">{project.title}</h3>
          <p className="mt-2 text-sm text-fg-dim leading-relaxed">{project.desc}</p>
          <ul className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((t) => <li key={t} className="tag">{t}</li>)}
          </ul>
          <div className="mt-5 flex gap-5 text-sm">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-underline text-fg font-medium">
                Live site ↗
              </a>
            )}
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="link-underline text-fg-dim">
                Source code
              </a>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = PROJECTS.filter((p) => filter === "All" || p.category === filter);
  return (
    <section id="projects" className="py-28 border-t border-white/6">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal type="up"><h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">Selected work</h2></Reveal>
        <Reveal type="up" delay={80}><p className="mt-4 text-fg-dim max-w-lg">Real builds for education, services and retail, from the database to the interface.</p></Reveal>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`filter-btn ${filter === f ? "filter-btn--active" : ""}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-8">
          {shown.map((p, i) => <ProjectCard key={p.title} project={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Process ---------------- */
function Process() {
  return (
    <section id="process" className="py-28 border-t border-white/6 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal type="up"><h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">How a project runs</h2></Reveal>
        <Reveal type="up" delay={80}><p className="mt-4 text-fg-dim max-w-lg">Four stages, start to finish, with no surprises in between.</p></Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-6 left-[12%] right-[12%] h-px bg-white/8" />
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.num} type="up" delay={i * 100} className="relative">
              <span className="process-num">{step.num}</span>
              <h3 className="font-display font-semibold text-lg mt-5">{step.title}</h3>
              <p className="text-sm text-fg-dim mt-2 leading-relaxed">{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact Section ---------------- */
function Contact() {
  return (
    <section id="contact" className="py-28 border-t border-white/6 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <Reveal type="up">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mb-2">Start a project</h2>
          <p className="text-fg-dim max-w-md mb-10">Tell me a bit about what you need — I reply within a day, usually sooner.</p>
        </Reveal>
        
        <Reveal type="up" delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Cursor glow + back to top ---------------- */
function CursorGlow() {
  const ref = useRef(null);
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine || prefersReducedMotion()) return;
    const el = ref.current;
    let raf = 0, x = 0, y = 0;
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.transform = `translate(${x - 200}px, ${y - 200}px)`;
        el.style.opacity = "1";
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => { window.removeEventListener("mousemove", onMove); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
      aria-label="Back to top"
      className={`to-top ${show ? "to-top--show" : ""}`}
    >
      ↑
    </button>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  return (
    <footer className="border-t border-white/6 py-10">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-fg-faint">© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <div className="flex items-center gap-6 text-sm text-fg-dim">
          <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="hover:text-brand-teal transition-colors">GitHub</a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brand-teal transition-colors">LinkedIn</a>
          <a href={`mailto:${SITE.email}`} className="hover:text-brand-teal transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}

/* ---------------- App ---------------- */
export default function App() {
  return (
    <div className="bg-ink text-fg font-sans antialiased selection:bg-brand-teal/30 min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Process />
        <Contact />
      </main>
      <Footer />
      <CursorGlow />
      <BackToTop />
      <StickyWhatsApp />
      <ChatWidget />
    </div>
  );
}