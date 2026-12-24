import { useEffect, useState } from 'react';
import { initializeInteractions } from './interactions.js';
import Journey from './Journey.jsx';
import Sound from './Sound.jsx';
import WorkflowFigure from './WorkflowFigure.jsx';
import ProjectCarousel from './ProjectCarousel.jsx';
import ProjectVisual from './ProjectVisual.jsx';
import { projects } from './projects.js';

export default function App() {
  useEffect(initializeInteractions, []);
  const [paused, setPaused] = useState(false);

  return (
    <>
<svg className="symbol-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <symbol id="brand-s" viewBox="0 0 40 40"><path d="M2 31 15 10l6 10 5-8 12 19H2Zm8 0 7-11 7 11m-3-11 7 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><circle cx="23" cy="7" r="2.4" fill="currentColor"/></symbol>
    <symbol id="arrow-right" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></symbol>
    <symbol id="arrow-left" viewBox="0 0 24 24"><path d="M20 12H4m6-6-6 6 6 6"/></symbol>
    <symbol id="arrow-down" viewBox="0 0 24 24"><path d="M12 4v16m-6-6 6 6 6-6"/></symbol>
    <symbol id="arrow-up" viewBox="0 0 24 24"><path d="M12 20V4m-6 6 6-6 6 6"/></symbol>
    <symbol id="external" viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></symbol>
    <symbol id="chip" viewBox="0 0 24 24"><rect x="5" y="5" width="14" height="14"/><path d="M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/></symbol>
    <symbol id="path" viewBox="0 0 24 24"><path d="M4 19h5v-7h6V5h5M16 2l4 3-4 3"/><rect x="2" y="17" width="4" height="4"/></symbol>
    <symbol id="lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/></symbol>
    <symbol id="payment" viewBox="0 0 24 24"><path d="M3 5h18v14H3zM3 10h18M7 15h4m6 0h1"/></symbol>
    <symbol id="plus" viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></symbol>
    <symbol id="pin" viewBox="0 0 24 24"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/></symbol>
    <symbol id="menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></symbol>
  </defs>
</svg>
<a className="skip-link" href="#main">Skip to content</a>

<Journey paused={paused} />
<header className="site-header" id="top">
  <div className="container header-row">
    <a className="brand" href="#main" aria-label="Sarthiii, home">
      <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><use href="#brand-s"/></svg></span>
      <span className="brand-word">Sarthiii</span>
    </a>
    <button className="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Open navigation" hidden>
      <svg className="icon" aria-hidden="true"><use href="#menu"/></svg>
    </button>
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-links" id="nav-links">
        <a className="nav-link" href="#services">Services</a>
        <a className="nav-link" href="#work">Selected work</a>
        <a className="nav-link" href="#about">Experience</a>
        <a className="nav-link mobile-book" href="https://cal.com/sarthi">Book a call <span className="sr-only">on Cal.com</span></a>
      </div>
    </nav>
    <div className="film-controls">
      <button className="pause-scene" type="button" onClick={() => setPaused(value => !value)}
        aria-label={paused ? 'Resume scenery' : 'Pause scenery'} title={paused ? 'Resume scenery' : 'Pause scenery'}>
        <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={paused ? 'M4 2 14 8 4 14Z' : 'M4 2h2.5v12H4zm5.5 0H12v12H9.5z'} /></svg>
      </button>
      <Sound />
    </div>
    <a className="button button-outline header-book" href="https://cal.com/sarthi">Book a call <svg className="icon" aria-hidden="true"><use href="#external"/></svg><span className="sr-only">on Cal.com</span></a>
  </div>
</header>

<main id="main" tabIndex={-1}>
  <section className="hero" aria-labelledby="hero-title">
    <div className="container hero-intro">
      <p className="hero-signature">Sarthi · Product Engineer</p>
      <h1 id="hero-title"><span>Building for</span><span className="hero-title-serif">agents &amp; people.</span></h1>
      <p className="hero-copy">I turn ideas into working AI and payment products, from the first prototype to the details people use every day.</p>
      <div className="od-cluster hero-actions">
        <a className="button button-primary" href="https://cal.com/sarthi">Discuss a project <svg className="icon" aria-hidden="true"><use href="#external"/></svg><span className="sr-only">on Cal.com</span></a>
        <a className="text-link" href="#work">View selected work <svg className="icon" aria-hidden="true"><use href="#arrow-down"/></svg></a>
      </div>
    </div>
    <div className="container hero-bottom">
      <a className="scroll-hint" href="#services"><svg className="icon" aria-hidden="true"><use href="#arrow-down"/></svg>Scroll to explore</a>
    </div>
  </section>

  <section className="section services" id="services" aria-labelledby="services-title">
    <div className="container service-layout">
      <div>
        <div className="section-heading">
          <h2 id="services-title">What I build.</h2>
        </div>
        <div className="od-grid services-grid">
          <article className="service-card">
            <span className="service-symbol" aria-hidden="true"><svg className="icon"><use href="#chip"/></svg></span>
            <h3>AI automation</h3>
            <p>I turn manual document processes into tools that work with your existing systems.</p>
          </article>
          <article className="service-card">
            <span className="service-symbol" aria-hidden="true"><svg className="icon"><use href="#lock"/></svg></span>
            <h3>Private AI</h3>
            <p>I build search tools for your documents with your access rules and hosting requirements.</p>
          </article>
          <article className="service-card">
            <span className="service-symbol" aria-hidden="true"><svg className="icon"><use href="#payment"/></svg></span>
            <h3>Agent payments</h3>
            <p>I connect paid agent tools to stablecoin payments and keep a record of each transaction.</p>
          </article>
          <article className="service-card">
            <span className="service-symbol" aria-hidden="true"><svg className="icon"><use href="#path"/></svg></span>
            <h3>Product engineering</h3>
            <p>I scope the build, design the interface, connect your data and deploy the product.</p>
          </article>
        </div>
      </div>
      <div className="workshop">
        <WorkflowFigure />
        <a className="text-link" href="./better/raptor-engine-light.html">Explore the Raptor 2 test stand <svg className="icon" aria-hidden="true"><use href="#arrow-right"/></svg></a>
      </div>
    </div>
  </section>

  <section className="work-section" id="work" aria-labelledby="work-title">
    <span id="products" className="legacy-anchor" />
    <div className="work-stage" id="work-stage">
      <div className="container">
        <div className="section-heading">
          <h2 id="work-title">Selected work<span className="heading-period">.</span></h2>
        </div>
        <ProjectCarousel>
          {projects.map((project, index) => (
            <article className="work-card" key={project.name} aria-labelledby={`project-${index}`}>
              <div className={`work-art work-art-${project.color} work-art--${project.variant}`}>
                <ProjectVisual project={project} />
                <span className="project-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="work-body">
                <div className="work-meta"><span className="work-kind">{project.category}</span>{project.status && <span className="project-status">{project.status}</span>}</div>
                <h3 id={`project-${index}`}>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tags" aria-label="Project focus">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a className="text-link" href={project.url}>{project.linkLabel} <svg className="icon" aria-hidden="true"><use href={project.url.startsWith('#') ? '#arrow-right' : '#external'}/></svg></a>
              </div>
            </article>
          ))}
        </ProjectCarousel>
      </div>
    </div>
  </section>

  <section className="section about" id="about" aria-labelledby="about-title">
    <span id="experience" className="legacy-anchor" />
    <div className="container od-grid about-grid">
      <div className="od-stack about-intro">
        <h2 id="about-title">Product-minded.<br /><em>Hands-on.</em></h2>
        <p>I’m Sarthi, Head of Product at RouterLabs. I build AI and payment products and I’m open to client projects and engineering roles.</p>
        <div className="about-fact"><svg className="icon" aria-hidden="true"><use href="#pin"/></svg> Based in Berlin, Germany</div>
      </div>
      <div>
        <ol className="timeline timeline-current" aria-label="Current roles">
          <li className="timeline-entry"><span className="timeline-date">CURRENT</span><div className="od-stack timeline-body"><h3>Head of Product</h3><a className="timeline-company text-link" href="https://routerlabs.ai">RouterLabs <svg className="icon" aria-hidden="true"><use href="#external"/></svg></a></div></li>
          <li className="timeline-entry"><span className="timeline-date">FOUNDER</span><div className="od-stack timeline-body"><h3>5x founder</h3></div></li>
        </ol>
        <details className="experience-archive">
          <summary>More experience <span className="chapter-count">08</span><svg className="icon" aria-hidden="true"><use href="#plus"/></svg></summary>
          <ol className="timeline" aria-label="More experience and education">
            <li className="timeline-entry"><span className="timeline-date">2025-present</span><div className="od-stack timeline-body"><h3>Agentic Engineer &amp; DevRel</h3><span className="timeline-company">Masumi Network</span><p>Developer tools and payment infrastructure for AI agents, with DevRel across Masumi and Sokosumi.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2025-present</span><div className="od-stack timeline-body"><h3>DeFi Efficiency Researcher</h3><span className="timeline-company">DoubleZero</span><p>Research into protocol optimization, scalability, and DeFi infrastructure efficiency.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2025</span><div className="od-stack timeline-body"><h3>Events Lead</h3><span className="timeline-company">Bitget Builder</span><p>Community events and sponsorship coordination across Europe.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2024-2025</span><div className="od-stack timeline-body"><h3>Head of Operations</h3><span className="timeline-company">dxb.care</span><p>Concierge operations and client communication for blockchain investors.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2024-2025</span><div className="od-stack timeline-body"><h3>Full Stack Web3 Developer</h3><span className="timeline-company">FeeFlex Labs</span><p>Decentralized applications and Web3 infrastructure.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2023-2024</span><div className="od-stack timeline-body"><h3>Developer Advocate</h3><span className="timeline-company">Router Protocol</span><p>Workshops and developer onboarding for cross-chain DeFi.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2023</span><div className="od-stack timeline-body"><h3>Ambassador Developer</h3><span className="timeline-company">Push Protocol</span><p>Application development and education around blockchain communication.</p></div></li>
            <li className="timeline-entry"><span className="timeline-date">2023</span><div className="od-stack timeline-body"><h3>Blockchain Academy Graduate</h3><span className="timeline-company">Polkadot Blockchain Academy</span><p>Intensive blockchain development education.</p></div></li>
          </ol>
        </details>
      </div>
    </div>
  </section>

  <section className="section contact" id="contact" aria-labelledby="contact-title">
    <div className="container od-grid contact-grid">
      <h2 id="contact-title">I can do<br /><em>better tech.</em></h2>
      <div className="od-stack contact-copy"><p>Have a project or an engineering role in mind? Let’s talk.</p><a className="button button-primary" href="https://cal.com/sarthi">Discuss a project <svg className="icon" aria-hidden="true"><use href="#external"/></svg><span className="sr-only">on Cal.com</span></a><span className="booking-destination">cal.com/sarthi</span></div>
    </div>
  </section>
</main>

<footer className="site-footer">
  <div className="container footer-row">
    <a className="brand" href="#main" aria-label="Sarthiii, return to top"><span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40"><use href="#brand-s"/></svg></span><span className="brand-word">Sarthiii</span></a>
    <div className="od-field footer-meta"><span>© 2026 Sarthi</span><span>Product engineering. AI systems. Berlin.</span></div>
    <div className="od-cluster footer-links"><a className="text-link" href="https://www.linkedin.com/in/sarthib7/">LinkedIn <svg className="icon" aria-hidden="true"><use href="#external"/></svg></a><a className="text-link" href="https://github.com/Sarthib7">GitHub <svg className="icon" aria-hidden="true"><use href="#external"/></svg></a><a className="text-link" href="https://x.com/sarthib7" aria-label="Sarthi on X, @sarthib7">X @sarthib7 <svg className="icon" aria-hidden="true"><use href="#external"/></svg></a><a className="text-link" href="#main">Back to top <svg className="icon" aria-hidden="true"><use href="#arrow-up"/></svg></a></div>
  </div>
</footer>
    </>
  );
}
