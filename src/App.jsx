import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUpRight, Check, ChevronDown, Copy, Github, Linkedin, Mail, Menu, Sparkles, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const EMAIL = 'piyush.codex21@gmail.com';

const projects = [
  {
    id: 'aurasmile',
    title: 'AuraSmile',
    subtitle: 'A new standard in patient care',
    category: 'client',
    badge: 'Digital flagship Â· 2025',
    description: 'A refined digital home for a modern dental and skin studio, built around effortless discovery and appointment booking.',
    outcome: 'A complete clinic experience with instant WhatsApp booking, an AI receptionist, and a personalized client preview mode.',
    tags: ['Brand experience', 'WhatsApp', 'AI'],
    art: 'clinic',
    number: '01',
  },
  {
    id: 'kavach-ai',
    title: 'Kavach AI',
    subtitle: 'Clarity in a noisy world',
    category: 'ai',
    badge: 'Applied AI Â· 2025',
    description: 'A multimodal safety companion that helps people make sense of suspicious messages, links, and digital content.',
    outcome: 'A modular Python and Streamlit analysis flow with understandable risk signals and a focused, reassuring dashboard.',
    tags: ['Python', 'Multimodal AI', 'Streamlit'],
    art: 'signal',
    number: '02',
  },
  {
    id: 'sales-agent',
    title: 'A quieter kind of sales',
    subtitle: 'The always-on business assistant',
    category: 'saas',
    badge: 'AI automation Â· Concept',
    description: 'An intelligent assistant designed to understand a business, answer with context, and move conversations forward.',
    outcome: 'A RAG-led product concept connecting knowledge, qualification, and appointment scheduling into a single flow.',
    tags: ['Gemini', 'RAG', 'Supabase'],
    art: 'agent',
    number: '03',
  },
  {
    id: 'launch-systems',
    title: 'Launch systems',
    subtitle: 'From first impression to first lead',
    category: 'client',
    badge: 'Frontend systems Â· 2025',
    description: 'A flexible foundation for ambitious teams who need a confident, fast, and distinctly crafted web presence.',
    outcome: 'Reusable React components and responsive layouts made to reduce friction from the first click to the first conversation.',
    tags: ['React', 'Design systems', 'Vercel'],
    art: 'launch',
    number: '04',
  },
];

const services = [
  {
    name: 'Digital presence',
    price: 'â‚¹20,000',
    usd: '$399',
    timeline: '3â€“4 days',
    description: 'A considered, high-converting website for a business ready to look the part.',
    features: ['Custom visual direction', 'Responsive development', 'Lead capture & SEO foundations', 'Deployment support'],
  },
  {
    name: 'Intelligent experience',
    price: 'â‚¹25,000',
    usd: '$499',
    timeline: '5 days',
    description: 'A polished website paired with helpful automation that keeps conversations moving.',
    features: ['Everything in Digital Presence', 'AI assistant grounded in your content', 'WhatsApp booking flow', 'Two weeks of refinements'],
    popular: true,
  },
  {
    name: 'Product prototype',
    price: 'â‚¹35,000+',
    usd: '$799+',
    timeline: '10â€“14 days',
    description: 'A focused first version of your SaaS, AI tool, or full-stack product idea.',
    features: ['React product interface', 'Auth & data foundations', 'AI or RAG integration', 'Code handoff & deployment'],
  },
];

const projectFilters = [
  ['all', 'All work'],
  ['client', 'Web experiences'],
  ['ai', 'Applied AI'],
  ['saas', 'Products'],
];

function IconLink({ href, label, children }) {
  return (
    <a className="icon-link magnetic" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} aria-label={label}>
      {children}<ArrowUpRight size={15} strokeWidth={1.6} />
    </a>
  );
}

function ProjectArtwork({ art }) {
  return (
    <div className={`project-art art-${art}`} aria-hidden="true">
      <div className="art-grain" />
      {art === 'clinic' && (
        <div className="clinic-window">
          <div className="mock-top"><span className="mock-mark">a.</span><span>THE AURASMILE STUDIO</span><span className="mock-menu">MENU +</span></div>
          <div className="mock-copy"><small>CARE, CONSIDERED</small><strong>A softer kind<br />of confidence.</strong><i>SMILE Â· SKIN Â· SELF</i></div>
          <div className="mock-sun" />
          <div className="mock-bottom"><span>NOIDA, INDIA</span><span>BOOK A VISIT â†—</span></div>
        </div>
      )}
      {art === 'signal' && (
        <div className="signal-visual"><div className="signal-orbit orbit-a" /><div className="signal-orbit orbit-b" /><div className="signal-core"><Sparkles size={25} /></div><div className="signal-label label-one">SIGNAL / 01</div><div className="signal-label label-two">TRUST, BY DESIGN</div><div className="signal-line" /></div>
      )}
      {art === 'agent' && (
        <div className="agent-window"><div className="agent-nav"><span>FIELDNOTES / AI</span><span className="agent-status">â— ONLINE</span></div><div className="agent-greeting">Good morning,<br /><em>let's get to work.</em></div><div className="agent-chart"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><div className="agent-response"><span className="agent-dot">âœ³</span><span>3 conversations are ready for you</span><ArrowUpRight size={14} /></div></div>
      )}
      {art === 'launch' && (
        <div className="launch-visual"><div className="launch-disc disc-back" /><div className="launch-disc disc-front" /><div className="launch-type">MAKE<br /><i>IT</i><br />MATTER.</div><div className="launch-caption">A SYSTEM FOR WHAT'S NEXT</div><div className="launch-star">âœ³</div></div>
      )}
      <span className="art-index">SELECTED WORK â€” {projects.find((item) => item.art === art)?.number}</span>
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState('all');
  const [currency, setCurrency] = useState('INR');
  const [activeProject, setActiveProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preparedBrief, setPreparedBrief] = useState('');
  const [toast, setToast] = useState('');
  const [clock, setClock] = useState('--:--');
  const appRef = useRef(null);
  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);
  const toastTimer = useRef(null);
  const visibleProjects = filter === 'all' ? projects : projects.filter((project) => project.category === filter);

  const notify = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  };

  useEffect(() => {
    const updateTime = () => setClock(new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date()));
    updateTime();
    const timer = window.setInterval(updateTime, 30000);
    return () => {
      window.clearInterval(timer);
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!activeProject) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.body.classList.add('modal-open');
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.classList.remove('modal-open');
    };
  }, [activeProject]);

  useLayoutEffect(() => {
    const root = appRef.current;
    if (!root) return undefined;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis;
    let ticker;

    if (!reduceMotion) {
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: 0.9 });
      lenis.on('scroll', ScrollTrigger.update);
      ticker = (time) => lenis.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
    }

    const context = gsap.context(() => {
      if (reduceMotion) return;

      const progress = document.querySelector('.scroll-progress');
      gsap.to(progress, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.15 },
      });

      gsap.from('.hero-kicker, .hero-title .word, .hero-copy, .hero-actions, .hero-footnote', {
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        delay: 0.12,
      });
      gsap.from('.hero-art', { clipPath: 'inset(14% 12% 14% 12% round 48%)', scale: 0.88, opacity: 0, duration: 1.3, ease: 'power3.inOut', delay: 0.22 });
      gsap.to('.orbital-art', { yPercent: 12, rotate: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } });
      gsap.to('.hero-glow', { yPercent: 36, scale: 1.18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.8 } });
      gsap.to(root, {
        '--glow-r': 197,
        '--glow-g': 160,
        '--glow-b': 89,
        ease: 'none',
        scrollTrigger: { trigger: '.intro-band', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });
      gsap.to(root, {
        '--glow-r': 142,
        '--glow-g': 56,
        '--glow-b': 48,
        ease: 'none',
        scrollTrigger: { trigger: '.contact-section', start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      });

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 36,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray('.reveal-line').forEach((element) => {
        gsap.from(element, {
          yPercent: 110,
          rotate: 2,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
      gsap.utils.toArray('.service-card').forEach((element, index) => {
        gsap.from(element, {
          y: 46,
          opacity: 0,
          duration: 0.7,
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.services-grid', start: 'top 80%', once: true },
        });
      });

      const rail = document.querySelector('.story-rail');
      const story = document.querySelector('.story-section');
      if (rail && story && window.matchMedia('(min-width: 900px)').matches) {
        const distance = () => Math.max(0, rail.scrollWidth - story.clientWidth);
        const railTween = gsap.to(rail, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: story,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.utils.toArray('.project-art').forEach((art) => {
          gsap.fromTo(art, { clipPath: 'inset(10% 7% 10% 7%)', scale: 0.94 }, {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            ease: 'none',
            scrollTrigger: { trigger: art.closest('.project-panel'), containerAnimation: railTween, start: 'left 92%', end: 'left 40%', scrub: 0.7 },
          });
        });
      }

      gsap.to('.ambient-glow', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.services-section', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });
      gsap.to('.contact-orb', { y: -70, rotate: -10, ease: 'none', scrollTrigger: { trigger: '.contact-section', start: 'top bottom', end: 'bottom top', scrub: 0.8 } });

    }, root);

    return () => {
      context.revert();
      if (ticker) gsap.ticker.remove(ticker);
      if (lenis) lenis.destroy();
    };
  }, []);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, [visibleProjects.length]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = cursorRingRef.current;
    if (!cursor || !ring || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const moveDot = gsap.quickTo(cursor, 'x', { duration: 0.12, ease: 'power3' });
    const moveDotY = gsap.quickTo(cursor, 'y', { duration: 0.12, ease: 'power3' });
    const moveRing = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3' });
    const moveCursor = (event) => {
      moveDot(event.clientX);
      moveDotY(event.clientY);
      moveRing(event.clientX);
      moveRingY(event.clientY);
    };
    const hoverables = document.querySelectorAll('a, button, .project-art');
    const enter = () => ring.classList.add('cursor-hover');
    const leave = () => ring.classList.remove('cursor-hover');
    window.addEventListener('pointermove', moveCursor);
    hoverables.forEach((element) => {
      element.addEventListener('pointerenter', enter);
      element.addEventListener('pointerleave', leave);
    });
    return () => {
      window.removeEventListener('pointermove', moveCursor);
      hoverables.forEach((element) => {
        element.removeEventListener('pointerenter', enter);
        element.removeEventListener('pointerleave', leave);
      });
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const buttons = document.querySelectorAll('.magnetic');
    const cleanups = [];
    buttons.forEach((button) => {
      const move = (event) => {
        const rect = button.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        gsap.to(button, { x: x * 0.12, y: y * 0.16, duration: 0.35, ease: 'power3.out' });
      };
      const reset = () => gsap.to(button, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.45)' });
      button.addEventListener('pointermove', move);
      button.addEventListener('pointerleave', reset);
      cleanups.push(() => {
        button.removeEventListener('pointermove', move);
        button.removeEventListener('pointerleave', reset);
      });
    });
    const tiltCards = window.matchMedia('(pointer: fine) and (min-width: 900px)').matches
      ? document.querySelectorAll('.project-art')
      : [];
    tiltCards.forEach((card) => {
      const move = (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--tilt-x', `${-y * 3}deg`);
        card.style.setProperty('--tilt-y', `${x * 4}deg`);
      };
      const reset = () => {
        card.style.setProperty('--tilt-x', '0deg');
        card.style.setProperty('--tilt-y', '0deg');
      };
      card.addEventListener('pointermove', move);
      card.addEventListener('pointerleave', reset);
      cleanups.push(() => {
        card.removeEventListener('pointermove', move);
        card.removeEventListener('pointerleave', reset);
        reset();
      });
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, [filter, currency, menuOpen]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      notify('Email copied to clipboard');
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleInquiry = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const packageName = String(form.get('package') || '');
    const brief = String(form.get('brief') || '').trim();
    if (!name || !email || !brief) return;
    const message = `Hi Piyush,\n\nName: ${name}\nEmail: ${email}\nPackage: ${packageName}\n\nProject brief:\n${brief}`;
    setPreparedBrief(message);
    notify('Your project brief is ready');
  };

  const copyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      notify('Project brief copied');
    } catch {
      notify('Clipboard unavailable â€” please select and copy the brief');
    }
  };

  const scrollToContact = () => {
    setActiveProject(null);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="site-shell" ref={appRef}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="ambient-glow" aria-hidden="true" />
      <div className="cursor-dot" ref={cursorRef} aria-hidden="true" />
      <div className="cursor-ring" ref={cursorRingRef} aria-hidden="true" />

      <header className="site-header">
        <a className="brand magnetic" href="#top" aria-label="Piyush Kumar, home">
          <span className="brand-mark">P<span>.</span></span>
          <span className="brand-name">PIYUSH KUMAR<small>INDEPENDENT DEVELOPER</small></span>
        </a>
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work <span>01</span></a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services <span>02</span></a>
          <a href="#about" onClick={() => setMenuOpen(false)}>Approach <span>03</span></a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact <span>04</span></a>
        </nav>
        <a className="header-cta magnetic" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-layout">
            <div className="hero-content">
              <div className="hero-kicker"><span className="availability-dot" /> AVAILABLE FOR SELECT PROJECTS <span className="kicker-rule" /> INDIA Â· WORLDWIDE</div>
              <h1 className="hero-title">
                <span className="hero-title-line"><span className="word">Digital</span> <span className="word">with</span></span>
                <span className="hero-title-line"><span className="word title-italic">intention.</span></span>
                <span className="hero-title-line hero-title-last"><span className="word">Built</span> <span className="word">to</span> <span className="word">move</span> <span className="word title-outline">you.</span></span>
              </h1>
              <p className="hero-copy">I&apos;m Piyush â€” a developer and digital craftsperson shaping thoughtful websites, useful AI, and the moments in between.</p>
              <div className="hero-actions">
                <a className="button-primary magnetic" href="#work"><span>Explore selected work</span><ArrowDownRight size={17} /></a>
                <button className="button-text magnetic" onClick={copyEmail}><span>Have a project in mind?</span><Copy size={14} /></button>
              </div>
              <div className="hero-footnote"><span>SCROLL TO EXPLORE</span><span className="scroll-line"><i /></span><span>01 / 04</span></div>
            </div>
            <div className="hero-visual">
              <div className="hero-art">
                <div className="orbital-art">
                  <div className="orbital-ring ring-one" /><div className="orbital-ring ring-two" /><div className="orbital-ring ring-three" />
                  <div className="orb-core"><span className="orb-core-inner" /><span className="orb-shine" /></div>
                  <span className="orbit-point point-one" /><span className="orbit-point point-two" /><span className="orbit-point point-three" />
                  <div className="orbit-type">DESIGN<br /><em>Ã—</em> ENGINEERING</div>
                </div>
                <div className="visual-caption caption-top"><span>INDEPENDENT BY NATURE</span><span>EST. 2024</span></div>
                <div className="visual-caption caption-bottom"><span>MADE WITH INTENTION</span><span className="caption-star">âœ³</span></div>
              </div>
              <div className="visual-side-note">A LITTLE OBSESSION<br />WITH THE DETAILS â€” â†˜</div>
            </div>
          </div>
          <div className="hero-bottom-rule"><span>WEB Â· PRODUCT Â· AI</span><span>01â€”04</span></div>
        </section>

        <section className="intro-band" id="about">
          <div className="section-index" data-reveal><span>01 / A NOTE ON THE WORK</span><span>INDEPENDENT PRACTICE</span></div>
          <div className="intro-grid">
            <h2 className="intro-title" data-reveal>Good work should feel <em>inevitable.</em></h2>
            <div className="intro-copy" data-reveal>
              <p>I partner with people building something that matters â€” giving their ideas a clear voice, a careful interface, and technology that feels natural to use.</p>
              <a className="inline-link" href="#services">A considered process, from first thought to final detail <ArrowDownRight size={15} /></a>
            </div>
          </div>
          <div className="intro-signature" data-reveal><span className="signature-mark">P.</span><span>DESIGN-MINDED ENGINEERING<br />FOR THE HUMAN SIDE OF TECH</span><span className="signature-line" /><span>BASED IN INDIA<br />WORKING EVERYWHERE</span></div>
        </section>

        <section className="story-section" id="work">
          <div className="story-heading">
            <div><div className="eyebrow"><span>02</span> / SELECTED WORK</div><h2 className="section-title">Proof of <em>practice.</em></h2></div>
            <div className="work-controls">
              <span className="work-hint"><ArrowDown size={14} /> SCROLL TO MOVE</span>
              <div className="filter-list" role="group" aria-label="Filter projects">
                {projectFilters.map(([value, label]) => (
                  <button key={value} className={`filter-pill ${filter === value ? 'is-active' : ''}`} onClick={() => setFilter(value)} aria-pressed={filter === value}>{label}</button>
                ))}
              </div>
            </div>
          </div>
          <div className={`story-rail ${filter !== 'all' ? 'story-rail-filtered' : ''}`}>
            {visibleProjects.map((project) => (
              <article className={`project-panel ${project.art}`} key={project.id}>
                <button className="project-open" onClick={() => setActiveProject(project)} aria-label={`Read ${project.title} case study`}>
                  <ProjectArtwork art={project.art} />
                </button>
                <div className="project-info">
                  <div className="project-meta"><span>{project.badge}</span><span>CASE {project.number}</span></div>
                  <div className="project-title-row"><div><h3>{project.title}</h3><p>{project.subtitle}</p></div><button className="round-arrow magnetic" onClick={() => setActiveProject(project)} aria-label={`Open ${project.title} case study`}><ArrowUpRight size={20} /></button></div>
                </div>
              </article>
            ))}
          </div>
          <div className="story-footer"><span>THOUGHTFULLY MADE, NEVER OFF THE SHELF.</span><span>DRAG YOUR CURIOSITY â†’</span></div>
        </section>

        <section className="services-section" id="services">
          <div className="services-heading" data-reveal>
            <div><div className="eyebrow"><span>03</span> / WAYS TO WORK TOGETHER</div><h2 className="section-title">Small team.<br /><em>Serious craft.</em></h2></div>
            <div className="services-intro"><p>Clear scope, direct collaboration, and a thoughtful process from kickoff to launch.</p><div className="currency-switch" role="group" aria-label="Choose currency"><button className={currency === 'INR' ? 'currency-active' : ''} onClick={() => setCurrency('INR')}>INR â‚¹</button><button className={currency === 'USD' ? 'currency-active' : ''} onClick={() => setCurrency('USD')}>USD $</button></div></div>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <article className={`service-card ${service.popular ? 'service-featured' : ''}`} key={service.name}>
                <div className="service-topline"><span>0{index + 1} â€” {service.timeline}</span>{service.popular && <span className="popular-label"><Sparkles size={11} /> MOST REQUESTED</span>}</div>
                <div className="service-main"><h3>{service.name}</h3><p>{service.description}</p><div className="service-price">{currency === 'INR' ? service.price : service.usd}<span> / PROJECT</span></div></div>
                <ul>{service.features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                <button className="service-link" onClick={() => { const select = document.querySelector('#package'); if (select) select.value = service.name; scrollToContact(); }}>Start a conversation <ArrowUpRight size={15} /></button>
              </article>
            ))}
          </div>
          <div className="services-note" data-reveal><span>NEED SOMETHING DIFFERENT?</span><a href={`mailto:${EMAIL}`}>Let&apos;s shape a scope around it <ArrowUpRight size={14} /></a><span>âœ³</span></div>
        </section>

        <section className="manifesto-section">
          <div className="manifesto-orbit" aria-hidden="true"><div /><span>âœ³</span></div>
          <div className="manifesto-content" data-reveal>
            <div className="eyebrow"><span>04</span> / THE APPROACH</div>
            <h2>Less noise.<br /><em>More meaning.</em></h2>
            <p>Every pixel has a purpose. Every interaction earns its place. The result isn&apos;t just something that looks good â€” it&apos;s something that works beautifully.</p>
            <div className="principle-list"><span><i>01</i> CLARITY OVER COMPLEXITY</span><span><i>02</i> FEELING IN THE DETAILS</span><span><i>03</i> BUILT FOR THE REAL WORLD</span></div>
          </div>
          <div className="manifesto-bottom"><span>THOUGHTFUL BY DESIGN</span><span>PRECISE BY DEFAULT</span></div>
        </section>

        <section className="stack-section" data-reveal>
          <div className="stack-heading"><div className="eyebrow"><span>05</span> / THE TOOLKIT</div><h2>Modern tools.<br /><em>Human outcomes.</em></h2></div>
          <div className="stack-content"><p>The right tool for the right reason â€” chosen to make the experience faster, clearer, and more useful.</p><div className="stack-list"><span>React</span><span>Next.js</span><span>TypeScript</span><span>Tailwind</span><span>Python</span><span>Gemini</span><span>Supabase</span><span>GSAP</span><span>Vercel</span><span>Figma</span></div><div className="stack-note"><span className="stack-pulse" /> CURRENT LOCAL TIME <b>{clock} IST</b></div></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-orb" aria-hidden="true"><div className="contact-orb-core" /></div>
          <div className="contact-topline"><div className="eyebrow"><span>06</span> / YOUR NEXT CHAPTER</div><span>OPEN FOR SELECT COLLABORATIONS</span></div>
          <div className="contact-layout">
            <div className="contact-message" data-reveal><h2>Have a good<br />one in <em>mind?</em></h2><p>Tell me what you&apos;re working on. We can make something that feels like you â€” and works even better.</p><a className="contact-email magnetic" href={`mailto:${EMAIL}`}>{EMAIL}<ArrowUpRight size={16} /></a>            <div className="social-links"><IconLink href="https://github.com/piyush39-eng" label="GitHub"><Github size={16} /></IconLink><IconLink href="https://www.linkedin.com/in/piyush39-eng/" label="LinkedIn"><Linkedin size={16} /></IconLink><IconLink href={`mailto:${EMAIL}`} label="Email"><Mail size={16} /></IconLink></div></div>
            <form className="contact-form" onSubmit={handleInquiry} data-reveal>
              <label htmlFor="name">YOUR NAME</label><input id="name" name="name" required placeholder="How should I address you?" />
              <label htmlFor="email">EMAIL ADDRESS</label><input id="email" name="email" type="email" required placeholder="you@yourcompany.com" />
              <label htmlFor="package">WHAT ARE YOU LOOKING FOR?</label><div className="select-wrap"><select id="package" name="package"><option>Digital presence</option><option>Intelligent experience</option><option>Product prototype</option><option>Something else entirely</option></select><ChevronDown size={15} /></div>
              <label htmlFor="brief">A LITTLE ABOUT THE PROJECT</label><textarea id="brief" name="brief" rows="3" required placeholder="The idea, the ambition, the challenge..." />
              <button type="submit" className="form-submit magnetic"><span>Prepare your note</span><ArrowUpRight size={17} /></button>
              {preparedBrief && <div className="prepared-note"><div><Check size={14} /> YOUR NOTE IS READY</div><p>{preparedBrief}</p><div className="prepared-actions"><a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry')}&body=${encodeURIComponent(preparedBrief)}`}>OPEN EMAIL <ArrowUpRight size={13} /></a><button type="button" onClick={copyBrief}>COPY NOTE <Copy size={13} /></button></div></div>}
            </form>
          </div>
          <div className="contact-bottom"><span>GOOD THINGS START WITH A CONVERSATION.</span><span>âœ³</span></div>
        </section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#top">P<span>.</span></a><span>Â© {new Date().getFullYear()} PIYUSH KUMAR Â· MADE WITH CARE IN INDIA</span><a href="#top">BACK TO THE BEGINNING <ArrowUpRight size={12} /></a></footer>

      {activeProject && (
        <div className="case-overlay" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setActiveProject(null); }}>
          <section className="case-dialog" role="dialog" aria-modal="true" aria-labelledby="case-title">
            <button className="case-close" onClick={() => setActiveProject(null)} aria-label="Close case study"><X size={19} /></button>
            <div className="case-dialog-art"><ProjectArtwork art={activeProject.art} /></div>
            <div className="case-dialog-copy"><div className="eyebrow"><span>CASE {activeProject.number}</span> / {activeProject.badge}</div><h2 id="case-title">{activeProject.title}</h2><p>{activeProject.description}</p><div className="case-outcome"><span>THE OUTCOME</span><p>{activeProject.outcome}</p></div><div className="case-tags">{activeProject.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><button className="case-cta" onClick={scrollToContact}>Build something like this <ArrowUpRight size={15} /></button></div>
          </section>
        </div>
      )}

      <div className={`toast ${toast ? 'toast-visible' : ''}`} role="status">{toast}</div>
    </div>
  );
}

export default App;

