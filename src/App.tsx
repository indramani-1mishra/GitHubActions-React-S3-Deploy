import { Link, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'

const technologies = [
  { name: 'React', detail: 'UI library', mark: '⚛' },
  { name: 'TypeScript', detail: 'Type safety', mark: 'TS' },
  { name: 'Vite', detail: 'Build tool', mark: '▲' },
  { name: 'Tailwind CSS', detail: 'Utility styling', mark: '◒' },
  { name: 'React Router', detail: 'Navigation', mark: 'R' },
  { name: 'AWS S3', detail: 'Static hosting', mark: 'S3' },
  { name: 'CloudFront', detail: 'Global CDN', mark: 'CF' },
  { name: 'CI/CD', detail: 'Automated deploy', mark: '↻' },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h10M10 6l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Cloudly home">
        <span className="brand-mark"><span /></span>
        <span>cloudly</span>
      </Link>
      <nav aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <a className="header-link" href="https://aws.amazon.com/" target="_blank" rel="noreferrer">
        AWS Console <ArrowIcon />
      </a>
    </header>
  )
}

function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Deployment successful</div>
          <h1>Fast, modern,<br /><span>globally delivered.</span></h1>
          <p className="hero-description">
            A production-ready React experience, deployed with AWS S3 and
            CloudFront for speed, reliability, and scale.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/about">Explore the stack <ArrowIcon /></Link>
            <a className="secondary-button" href="#technology">View technologies</a>
          </div>
        </div>

        <div className="architecture" aria-label="Deployment architecture diagram">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="cloud-node node-vite">
            <span className="node-icon">▲</span>
            <span><b>Vite</b><small>Build</small></span>
          </div>
          <div className="cloud-node node-s3">
            <span className="node-icon">S3</span>
            <span><b>AWS S3</b><small>Origin</small></span>
          </div>
          <div className="cloud-node node-cf">
            <span className="node-icon">CF</span>
            <span><b>CloudFront</b><small>Global edge</small></span>
          </div>
          <div className="client-node">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="4" width="18" height="13" rx="2" />
              <path d="M8 21h8M12 17v4" />
            </svg>
            <span>Your users</span>
          </div>
          <span className="flow-line flow-one" />
          <span className="flow-line flow-two" />
          <span className="flow-line flow-three" />
        </div>
      </section>

      <section className="tech-section" id="technology">
        <div className="section-heading">
          <div>
            <span className="section-kicker">Built with intention</span>
            <h2>Technology stack</h2>
          </div>
          <p>Every layer selected for developer experience and production performance.</p>
        </div>
        <div className="tech-grid">
          {technologies.map((technology) => (
            <article className="tech-card" key={technology.name}>
              <div className="tech-mark">{technology.mark}</div>
              <div>
                <h3>{technology.name}</h3>
                <p>{technology.detail}</p>
              </div>
              <span className="tech-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="about-page">
      <section className="about-card">
        <span className="section-kicker">About this project</span>
        <h1>Designed to deploy.<br />Built to scale.</h1>
        <p>
          This application demonstrates a complete modern frontend deployment:
          React components, TypeScript type checking, Tailwind CSS utilities,
          Vite builds, AWS S3 hosting, CloudFront delivery, and CI/CD automation.
        </p>
        <Link className="primary-button" to="/">Back to home <ArrowIcon /></Link>
      </section>
    </main>
  )
}

function App() {
  return (
    <div className="app-shell">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
