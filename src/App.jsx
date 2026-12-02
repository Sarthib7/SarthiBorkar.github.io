import { useEffect, useRef } from 'react';
import { projects } from './projects.js';

function bindCursorTilt(figure) {
  if (!figure) return undefined;
  const shell = figure.closest('.project-media,.product-media') ?? figure;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const render = () => {
    frame = 0;
    if (reduceMotion.matches || !finePointer.matches) return;
    const rect = shell.getBoundingClientRect();
    const x = (pointerX - rect.left) / rect.width - 0.5;
    const y = (pointerY - rect.top) / rect.height - 0.5;
    figure.style.transform = `perspective(720px) translate3d(${(x * 16).toFixed(2)}px, ${(y * 12).toFixed(2)}px, 0) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) scale(1.045)`;
  };
  const onPointerMove = event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!frame) frame = requestAnimationFrame(render);
  };
  const reset = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    figure.style.transform = '';
  };

  shell.addEventListener('pointermove', onPointerMove);
  shell.addEventListener('pointerleave', reset);
  return () => {
    reset();
    shell.removeEventListener('pointermove', onPointerMove);
    shell.removeEventListener('pointerleave', reset);
  };
}

function ArrowIcon() {
  return <svg className="icon" aria-hidden="true"><use href="#arrow-right" /></svg>;
}


function ProjectFigure({ project }) {
  const figureRef = useRef(null);
  useEffect(() => bindCursorTilt(figureRef.current), []);
  return <object ref={figureRef} data={project.media} type="image/svg+xml" width={project.width} height={project.height} loading="lazy" aria-hidden="true" />;
}

function BuildMap() {
  return (
    <svg className="build-map" viewBox="0 0 560 300" aria-hidden="true">
      <path className="map-grid" d="M40 60H520M40 120H520M40 180H520M40 240H520M100 36V264M200 36V264M300 36V264M400 36V264M500 36V264" />
      <path className="map-route" d="M74 220C132 190 158 178 205 154C258 127 296 119 346 96C398 72 432 62 490 48" />
      <g className="map-node">
        <rect x="34" y="202" width="96" height="42" />
        <text x="82" y="228">IDEA</text>
      </g>
      <g className="map-node">
        <rect x="160" y="140" width="108" height="42" />
        <text x="214" y="166">SCOPE</text>
      </g>
      <g className="map-node">
        <rect x="306" y="82" width="124" height="42" />
        <text x="368" y="108">PROTOTYPE</text>
      </g>
      <g className="map-node map-node-final">
        <rect x="438" y="28" width="92" height="42" />
        <text x="484" y="54">SHIP</text>
      </g>
      <path className="map-measure" d="M35 270H529M35 264V276M529 264V276" />
      <text className="map-note" x="282" y="288">ONE CLEAR PATH, MEASURED IN WORKING SOFTWARE</text>
    </svg>
  );
}

export default function App() {
  return (
    <>
      <svg className="symbol-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <symbol id="arrow-right" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></symbol>
        </defs>
      </svg>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header" id="top">
        <a className="brand" href="#main" aria-label="Sarthiii, home">
          <span className="brand-mark" aria-hidden="true"><img src="./nftgrok.png" alt="" width="32" height="32" /></span>
          <span className="brand-word">Sarthiii</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-action" href="https://cal.com/sarthi">Start a build</a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div className="hero-copy">
              <h1 id="hero-title">AI products, agent payments, and tools built to ship.</h1>
              <p className="hero-lede">I am Sarthi. I design and engineer practical systems for teams that need working software, clear scope, and momentum after the first prototype.</p>
              <div className="hero-actions" role="group" aria-label="Primary actions">
                <a className="button button-primary" href="https://cal.com/sarthi">Discuss a build <ArrowIcon /></a>
                <a className="button button-secondary" href="#work">See the proof</a>
              </div>
              <ul className="hero-facts" aria-label="Profile facts">
                <li>Product engineering</li>
                <li>AI systems</li>
                <li>Agent payments</li>
                <li>Berlin, Germany</li>
              </ul>
            </div>

            <aside className="build-proof" aria-label="Current build profile">
              <div className="proof-topline"><span>CURRENT BUILD</span><span>REV 2026.11</span></div>
              <BuildMap />
              <dl className="proof-list">
                <div><dt>Current role</dt><dd>Head of Product, RouterLabs</dd></div>
                <div><dt>Founder history</dt><dd>5x founder</dd></div>
                <div><dt>Build focus</dt><dd>AI systems and agent payment infrastructure</dd></div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="process-strip" aria-label="How builds move">
          <ol>
            <li><span>01</span>Scope the useful thing</li>
            <li><span>02</span>Prototype the risky part</li>
            <li><span>03</span>Ship the working system</li>
            <li><span>04</span>Measure, refine, repeat</li>
          </ol>
        </section>

        <section className="section services" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <h2 id="services-title">Capabilities for working products.</h2>
            <p>Each engagement starts with one useful outcome, then moves through the technical details that make it real.</p>
          </div>
          <div className="service-list">
            <article className="service-row">
              <span className="service-index">01</span>
              <h3>AI automation</h3>
              <p>Document workflows and internal tools connected to your systems.</p>
              <span className="service-output">Workflow tools</span>
            </article>
            <article className="service-row">
              <span className="service-index">02</span>
              <h3>Private AI</h3>
              <p>Search company knowledge with control over access and hosting.</p>
              <span className="service-output">Private knowledge systems</span>
            </article>
            <article className="service-row">
              <span className="service-index">03</span>
              <h3>Agent payments</h3>
              <p>Paid tools for agents, stablecoin settlement, and transaction records.</p>
              <span className="service-output">Payment rails</span>
            </article>
            <article className="service-row">
              <span className="service-index">04</span>
              <h3>Product engineering</h3>
              <p>Interface, data, integration, deployment, and the details between prototype and production.</p>
              <span className="service-output">Working software</span>
            </article>
          </div>
        </section>

        <section className="section work" id="work" aria-labelledby="work-title">
          <div className="section-heading section-heading-split">
            <div>
              <h2 id="work-title">Selected builds.</h2>
              <p>Six projects across agent infrastructure, shared finance, developer context, robotics, and multiplayer systems.</p>
            </div>
            <a className="text-link" href="https://github.com/Sarthib7">GitHub profile <ArrowIcon /></a>
          </div>
          <div className="project-grid">
            {projects.map(project => (
              <article className="project-card" key={project.name}>
                <div className="project-media">
                  <ProjectFigure project={project} />
                </div>
                <div className="project-content">
                  <div className="project-meta"><span>{project.category}</span><span>{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags" role="list" aria-label={`${project.name} focus areas`}>{project.tags.map(tag => <span role="listitem" key={tag}>{tag}</span>)}</div>
                  <a className="text-link" href={project.url}>{project.linkLabel} <ArrowIcon /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section experience" id="experience" aria-labelledby="experience-title">
          <div className="section-heading">
            <h2 id="experience-title">Product-minded. Hands-on.</h2>
            <p>Current work spans product leadership, founder work, AI agent infrastructure, and payment systems.</p>
          </div>
          <div className="experience-grid">
            <ol className="timeline timeline-current" aria-label="Current roles">
              <li><span className="timeline-date">CURRENT</span><div><h3>Head of Product</h3><a href="https://routerlabs.ai">RouterLabs</a></div></li>
              <li><span className="timeline-date">FOUNDER</span><div><h3>5x founder</h3><span>Across five ventures</span></div></li>
              <li><span className="timeline-date">2025–PRESENT</span><div><h3>Agentic Engineer &amp; DevRel</h3><span>Masumi Network</span><p>Developer tools and payment infrastructure for AI agents.</p></div></li>
              <li><span className="timeline-date">2025–PRESENT</span><div><h3>DeFi Efficiency Researcher</h3><span>DoubleZero</span><p>Research into protocol optimization and DeFi infrastructure efficiency.</p></div></li>
            </ol>
            <aside className="experience-note">
              <h3>What teams get.</h3>
              <p>Someone who can frame the product decision, write the implementation plan, build the first version, and stay honest about what is proven.</p>
              <details className="experience-archive">
                <summary>More experience</summary>
                <ol>
                  <li><span>2025</span>Events Lead, Bitget Builder</li>
                  <li><span>2024–2025</span>Head of Operations, dxb.care</li>
                  <li><span>2024–2025</span>Full Stack Web3 Developer, FeeFlex Labs</li>
                  <li><span>2023–2024</span>Developer Advocate, Router Protocol</li>
                  <li><span>2023</span>Polkadot Blockchain Academy Graduate</li>
                </ol>
              </details>
            </aside>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div>
              <h2 id="contact-title">Have something worth building?</h2>
              <p>Bring the rough idea, the broken workflow, or the system that needs to become real. We can scope the next useful step in one call.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="https://cal.com/sarthi">Discuss a build <ArrowIcon /></a>
              <span>cal.com/sarthi</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#main" aria-label="Sarthiii, return to top">
          <span className="brand-mark" aria-hidden="true"><img src="./nftgrok.png" alt="" width="32" height="32" /></span>
          <span className="brand-word">Sarthiii</span>
        </a>
        <p>© 2026 Sarthi. Product engineering, AI systems, Berlin.</p>
        <div className="footer-links">
          <a href="https://github.com/Sarthib7">GitHub</a>
          <a href="https://www.linkedin.com/in/sarthib7/">LinkedIn</a>
          <a href="https://x.com/sarthib7">X</a>
        </div>
      </footer>
    </>
  );
}
