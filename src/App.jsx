import { useEffect, useRef, useState } from 'react';
import { profile, stats, skills, experience, projects, courses, education, defaultTheme } from './data.js';

const THEMES = [
  { id: 'violet', name: 'Violet', colors: ['#8b5cf6', '#c084fc', '#e879f9'] },
  { id: 'aurora', name: 'Aurora', colors: ['#7c5cff', '#00d4ff', '#ff4d9d'] },
  { id: 'terminal', name: 'Terminal', colors: ['#00e676', '#00e5ff', '#c6ff00'] },
  { id: 'cloud', name: 'AWS Cloud', colors: ['#3b82f6', '#38bdf8', '#ff9900'] },
  { id: 'sunset', name: 'Sunset', colors: ['#ff5e3a', '#ffc145', '#ff2e88'] },
  { id: 'light', name: 'Light', colors: ['#f5f6fb', '#6246ea', '#e11d74'] },
];

function ThemeSwitcher() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || defaultTheme || 'violet'
  );
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div className="theme-switcher">
      {open && (
        <div className="theme-panel" role="menu">
          {THEMES.map((t) => (
            <button
              key={t.id}
              className={`theme-option ${theme === t.id ? 'active' : ''}`}
              onClick={() => {
                setTheme(t.id);
                setOpen(false);
              }}
            >
              <span className="swatch">
                {t.colors.map((c) => <i key={c} style={{ background: c }} />)}
              </span>
              {t.name}
            </button>
          ))}
        </div>
      )}
      <button
        className="theme-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Change theme"
        title="Change theme"
      >
        🎨
      </button>
    </div>
  );
}

/* ---------- hooks ---------- */

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useTypewriter(words, speed = 70, pause = 1600) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), pause);
    else if (deleting && text === '') {
      setDeleting(false);
      setI((n) => n + 1);
    } else
      t = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? speed / 2 : speed
      );
    return () => clearTimeout(t);
  }, [text, deleting, i, words, speed, pause]);

  return text;
}

/* ---------- layout pieces ---------- */

function Background() {
  const glow = useRef(null);
  useEffect(() => {
    const move = (e) => {
      if (glow.current)
        glow.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`;
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);
  return (
    <div className="bg" aria-hidden="true">
      <div className="grid" />
      <div className="blob b1" />
      <div className="blob b2" />
      <div className="blob b3" />
      <div className="cursor-glow" ref={glow} />
      <div className="noise" />
    </div>
  );
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setP((h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 || 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="progress" style={{ width: `${p}%` }} />;
}

const links = ['about', 'skills', 'experience', 'projects', 'courses', 'contact'];

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <a href="#home" className="logo">
        <span className="accent">&lt;</span>MS<span className="accent">/&gt;</span>
      </a>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
        <span className={open ? 'x' : ''} />
      </button>
      <ul className={open ? 'open' : ''}>
        {links.map((l, i) => (
          <li key={l}>
            <a href={`#${l}`} onClick={() => setOpen(false)}>
              <span className="mono accent">0{i + 1}.</span> {l}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SectionTitle({ num, title, sub }) {
  return (
    <div className="section-title reveal">
      <span className="mono accent">0{num}.</span>
      <h2>{title}</h2>
      <span className="line" />
      {sub && <p className="sub">{sub}</p>}
    </div>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const typed = useTypewriter(profile.roles);
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <p className="mono hello reveal">👋 Hi there, I'm</p>
        <h1 className="reveal">
          <span className="gradient-text">{profile.name}</span>
        </h1>
        <h3 className="mono typed reveal">
          &gt; {typed}
          <span className="caret">▍</span>
        </h3>
        <p className="lead reveal">
          I build applications, from NetSuite customizations to React portals, and the AWS
          cloud and DevOps automation that ships and scales them reliably.
        </p>
        <div className="cta reveal">
          <a href="#projects" className="btn primary">View my work →</a>
          <a href="#contact" className="btn ghost">Get in touch</a>
          {profile.resume && (
            <a href={profile.resume} className="btn ghost" download>Resume ↓</a>
          )}
        </div>
        <div className="socials reveal">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          )}
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>

      <div className="code-card reveal" aria-hidden="true">
        <div className="code-head">
          <span className="dot r" /><span className="dot y" /><span className="dot g" />
          <span className="mono file">saifuddin.js</span>
        </div>
        <pre className="mono">
{`/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 */
define(['N/search'], (search) => {
  const engineer = {
    name: `}<span className="s">'Saifuddin'</span>{`,
    role: `}<span className="s">'Associate Engineer'</span>{`,
    dev: [`}<span className="s">'SuiteScript'</span>{`, `}<span className="s">'React'</span>{`],
    cloud: [`}<span className="s">'AWS'</span>{`, `}<span className="s">'Terraform'</span>{`],
    devops: [`}<span className="s">'Docker'</span>{`, `}<span className="s">'K8s'</span>{`, `}<span className="s">'Jenkins'</span>{`],
    available: `}<span className="k">true</span>{`,
  };
  return { onRequest: (ctx) =>
    ctx.response.write(`}<span className="s">"Let's build! 🚀"</span>{`) };
});`}
        </pre>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <SectionTitle num={1} title="About me" />
      <div className="about">
        <div className="about-text reveal">
          <p>{profile.summary}</p>
          <p>
            Based in <span className="accent">{profile.location}</span>. I enjoy the full
            journey: writing the code, containerizing it, provisioning the infrastructure as
            code, and automating the pipeline that ships it to the cloud.
          </p>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat glass reveal" key={s.label}>
              <span className="stat-value gradient-text">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const all = skills.flatMap((s) => s.items);
  return (
    <section id="skills">
      <SectionTitle num={2} title="Skills" sub="Tools and technologies I work with" />
      <div className="marquee reveal">
        <div className="track">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="mono">{s} ✦</span>
          ))}
        </div>
      </div>
      <div className="skills-grid">
        {skills.map((g) => (
          <div className="skill-card glass reveal" key={g.title}>
            <div className="skill-icon">{g.icon}</div>
            <h3>{g.title}</h3>
            <div className="chips">
              {g.items.map((i) => (
                <span className="chip" key={i}>{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience">
      <SectionTitle num={3} title="Experience & Education" />
      <div className="timeline">
        {experience.map((e) => (
          <div className="t-item reveal" key={e.role}>
            <span className="t-dot pulse" />
            <div className="t-card glass">
              <span className="mono period">{e.period}</span>
              <h3>{e.role}</h3>
              <p className="company accent">@ {e.company}</p>
              <ul>
                {e.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <div className="chips">
                {e.tags.map((t) => <span className="chip" key={t}>{t}</span>)}
              </div>
            </div>
          </div>
        ))}
        {education.map((ed) => (
          <div className="t-item reveal" key={ed.degree}>
            <span className="t-dot edu" />
            <div className="t-card glass small">
              <span className="mono period">{ed.period}</span>
              <h3>🎓 {ed.degree}</h3>
              <p className="company">{ed.school}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ p, index }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty('--mx', `${x}px`);
    el.style.setProperty('--my', `${y}px`);
    el.style.transform = `perspective(900px) rotateY(${(x / r.width - 0.5) * 8}deg) rotateX(${
      -(y / r.height - 0.5) * 8
    }deg)`;
  };
  const onLeave = () => (ref.current.style.transform = '');
  return (
    <article
      className="project reveal"
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ '--accent': p.accent }}
    >
      <div className="project-top">
        <span className="project-emoji">{p.emoji}</span>
        <span className="mono project-num">0{index + 1}</span>
      </div>
      <h3>{p.title}</h3>
      <p className="project-desc">{p.description}</p>
      <ul>
        {p.points.map((pt) => <li key={pt}>{pt}</li>)}
      </ul>
      <div className="chips">
        {p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}
      </div>
      {(p.github || p.live) && (
        <div className="project-links">
          {p.github && <a href={p.github} target="_blank" rel="noreferrer">Code ↗</a>}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
        </div>
      )}
    </article>
  );
}

function Projects() {
  return (
    <section id="projects">
      <SectionTitle num={4} title="Projects" sub="Things I've built" />
      <div className="projects">
        {projects.map((p, i) => <ProjectCard p={p} index={i} key={p.title} />)}
      </div>
    </section>
  );
}

function Courses() {
  return (
    <section id="courses">
      <SectionTitle num={5} title="Courses & Certifications" />
      <div className="courses">
        {courses.map((c) => {
          const Tag = c.link ? 'a' : 'div';
          return (
            <Tag
              className="course glass reveal"
              key={c.title}
              {...(c.link ? { href: c.link, target: '_blank', rel: 'noreferrer' } : {})}
            >
              <span className="course-icon">{c.icon}</span>
              <div>
                <h3>{c.title}</h3>
                <p className="mono">{c.provider}</p>
              </div>
              <span className="badge">✓ Certified</span>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <section id="contact" className="contact">
      <SectionTitle num={6} title="Let's connect" />
      <div className="contact-card glass reveal">
        <h3 className="big gradient-text">Have a project or opportunity?</h3>
        <p>
          I'm open to new roles and collaborations in software development, AWS cloud and DevOps.
          My inbox is always open.
        </p>
        <div className="cta center">
          <a href={`mailto:${profile.email}`} className="btn primary">Say hello ✉️</a>
          <button className="btn ghost" onClick={copy}>
            {copied ? 'Copied! ✓' : profile.email}
          </button>
        </div>
        <div className="contact-meta mono">
          <span>📍 {profile.location}</span>
          <span>📞 {profile.phone}</span>
          <a href={profile.github} target="_blank" rel="noreferrer">🐙 GitHub</a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">💼 LinkedIn</a>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Background />
      <ScrollProgress />
      <ThemeSwitcher />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Courses />
        <Contact />
      </main>
      <footer className="mono">
        Designed & built by {profile.name} · {new Date().getFullYear()}
      </footer>
    </>
  );
}
