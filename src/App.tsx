import { Suspense, lazy, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Layers3, Users, GraduationCap } from 'lucide-react'

const Scene = lazy(() => import('./Scene'))

const projects = [
  {
    number: '01',
    name: 'Sistem Absensi Tera Esports',
    type: 'Full-Stack Developer',
    description: 'Built a QR Code-based web attendance application integrated with participation points and an automated leaderboard. Digitized officer activity reviews, reducing attendance reconciliation time by up to 80% for more than 50 officers.',
    stack: ['React', 'TypeScript', 'Laravel'],
    demo: 'https://absensi-te.vercel.app/',
    source: 'https://github.com/Xorions/PROJECT-ABSENSI-TE',
    tag: 'INDEPENDENT PROJECT',
    screenshot: '/screenshots/absensi-te.png',
    screenshotAlt: 'Staff of the Month attendance system homepage',
  },
  {
    number: '02',
    name: 'Sistem Informasi Posyandu Desa Sabah Balau',
    type: 'Frontend & Backend Developer',
    description: 'Developed an integrated maternal and child health management platform covering growth monitoring, nutrition analysis, immunization scheduling, and automated reporting. Improved the Sabah Balau Village Posyandu record-keeping system, reducing data consolidation and child-record lookup time by up to 80% for more than 80 children.',
    stack: ['PHP', 'Laravel', 'React', 'TypeScript', 'Tailwind CSS'],
    demo: 'https://posyandusabahbalau.vercel.app/',
    source: 'https://github.com/Xorions/Sistem-Informasi-Posyandu',
    tag: 'INDEPENDENT PROJECT',
    screenshot: '/screenshots/posyandu-dashboard.png',
    screenshotExtra: '/screenshots/posyandu-login.png',
    screenshotAlt: 'Posyandu Terpadu dashboard',
  },
  {
    number: '03',
    name: 'BOT-Sinyal & Market Scanner',
    type: 'Python Automation Developer',
    description: 'Designed a Python trading-signal engine that scans markets 24/7. Chart-based evaluation and a confidence threshold of at least 65% filter signals for real-time Telegram alerts. Snapshot from Dec 12, 2026: 241 coins scanned and a 62% seven-day win rate (10/16 signals).',
    stack: ['Python', 'Data Analysis', 'Automation'],
    source: 'https://github.com/Xorions/BOT-Sinyal-Trading-Experiment',
    tag: 'PYTHON AUTOMATION',
    screenshot: '/screenshots/bot-sinyal-telegram.png',
    screenshotAlt: 'Telegram market scanner report showing 241 coins scanned and a 62 percent seven-day win rate',
  },
  {
    number: '04',
    name: 'Cek Ruang ITERA',
    type: 'Frontend Developer',
    description: 'Developed an application for quickly checking classroom and auditorium availability, helping the ITERA community plan event schedules. The mobile-friendly search and filters helped students and staff find available rooms up to 70% faster than with difficult-to-navigate spreadsheets.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    demo: 'https://ruang-itera.netlify.app/',
    source: 'https://github.com/Xorions/cek-ruang-itera',
    tag: 'INDEPENDENT PROJECT',
    screenshot: '/screenshots/cek-ruang-itera.png',
    screenshotAlt: 'Ruang ITERA room availability homepage',
  },
  {
    number: '05',
    name: 'Landing Page Villa',
    type: 'Web Developer',
    description: 'A responsive landing page introducing a mountain villa, its facilities, guest stories, and booking options.',
    stack: ['Web Design', 'Landing Page', 'Hospitality'],
    demo: 'https://villabambu.netlify.app/',
    source: 'https://github.com/Xorions/Landing-page-villa',
    tag: 'INDEPENDENT PROJECT',
    screenshot: '/screenshots/landing-page-villa.png',
    screenshotAlt: 'Villa Bambu landing page',
  },
]

const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'C++', 'HTML', 'CSS'] },
  { title: 'Web', items: ['React', 'TypeScript', 'PHP', 'Laravel'] },
  { title: 'Exploring', items: ['Kotlin', 'Go'] },
]

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' as const } },
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>RAKHA<span>.</span></a>
          <button className="mobile-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#experience" onClick={closeMenu}>Experience</a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14} /></a>
          </div>
        </nav>
      </header>

      <section className="hero container" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={reveal} className="eyebrow"><span className="status-dot" /> INFORMATICS ENGINEERING · ITERA</motion.div>
          <motion.h1 initial="hidden" animate="show" variants={{...reveal, show:{...reveal.show, transition:{...reveal.show.transition, delay:.08}}}}>
            Building digital<br /><span>experiences</span><i>.</i>
          </motion.h1>
          <motion.p className="hero-desc" initial="hidden" animate="show" variants={{...reveal, show:{...reveal.show, transition:{...reveal.show.transition, delay:.16}}}}>
            I’m Rakha Daffa, an Informatics Engineering student and junior software developer interested in creating practical digital solutions.
          </motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="show" variants={{...reveal, show:{...reveal.show, transition:{...reveal.show.transition, delay:.24}}}}>
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={16} /></a>
            <a className="button button-ghost" href="https://github.com/Xorions" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
          </motion.div>
          <div className="hero-meta"><span>BASED IN BANDAR LAMPUNG, ID</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
        <div className="hero-art">
          <div className="art-glow" />
          <Suspense fallback={<div className="scene-fallback"><div className="fallback-orb" /></div>}><Scene /></Suspense>
          <div className="art-caption"><span>FIG. 01</span><span>INTERACTIVE 3D / LAPTOP</span></div>
        </div>
        <div className="hero-index">PORTFOLIO — 001 / 2026</div>
      </section>

      <section className="intro section container" id="about">
        <div className="section-kicker"><span>01 / ABOUT</span><span>GET TO KNOW ME</span></div>
        <div className="intro-grid">
          <h2>Curious by nature.<br /><span>Builder by practice.</span></h2>
          <div className="intro-text">
            <p>I’m an Informatics Engineering student at Institut Teknologi Sumatera (ITERA), interested in AI and machine learning, automation, cybersecurity, and full stack development. I enjoy turning ideas into useful software and practical digital systems.</p>
            <p>Beyond coding, I’ve developed leadership and collaboration skills through student organizations, including my role in human resources at Tera Esports.</p>
            <a className="text-link" href="https://github.com/Xorions" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a>
          </div>
        </div>
        <div className="quick-stats">
          <div><Code2 /><strong>Software</strong><span>Building useful tools</span></div>
          <div><Layers3 /><strong>Web systems</strong><span>From idea to deployment</span></div>
          <div><Users /><strong>Leadership</strong><span>People & collaboration</span></div>
          <div><GraduationCap /><strong>ITERA</strong><span>Informatics Engineering</span></div>
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="container">
          <div className="section-kicker"><span>02 / SELECTED WORK</span><span>A FEW THINGS I’VE BUILT</span></div>
          <div className="section-heading"><h2>Turning ideas<br /><span>into reality.</span></h2><p>Independent projects focused on making everyday processes simpler and more accessible.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <motion.article className="project-card" key={project.number} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} variants={reveal}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-tag">{project.tag}</div>
                  <h3>{project.name}</h3>
                  <div className="project-type"><strong>Role:</strong> {project.type}</div>
                  <p>{project.description}</p>
                  <div className="chips">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14} /></a>}
                    <a href={project.source} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                  </div>
                </div>
                <div className={`project-visual visual-${project.number}`}>
                  <a className={`project-screenshot ${project.number === '03' ? 'project-screenshot-contain' : ''}`} href={project.screenshot} target="_blank" rel="noreferrer" aria-label={`Open screenshot: ${project.screenshotAlt}`}>
                    <img src={project.screenshot} alt={project.screenshotAlt} loading="lazy" />
                  </a>
                  {project.screenshotExtra && <a className="project-screenshot-extra" href={project.screenshotExtra} target="_blank" rel="noreferrer" aria-label="Open Posyandu login screenshot"><img src={project.screenshotExtra} alt="Posyandu Terpadu login page" loading="lazy" /></a>}
                </div>
                <div className="project-arrow"><ArrowUpRight size={20}/></div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="skills section container" id="skills">
        <div className="section-kicker"><span>03 / TOOLKIT</span><span>TECHNOLOGIES & AREAS</span></div>
        <div className="section-heading"><h2>Tools for<br /><span>the work.</span></h2><p>I keep learning and expanding my toolkit. These are technologies I’ve used or explored across projects and coursework.</p></div>
        <div className="skill-grid">
          {skills.map((group, index) => <div className="skill-group" key={group.title}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="chips">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}
        </div>
        <p className="skill-note">Experience levels vary by technology; I’m continuously developing my skills through practice and independent projects.</p>
      </section>

      <section className="experience section" id="experience">
        <div className="container">
          <div className="section-kicker"><span>04 / JOURNEY</span><span>EXPERIENCE & EDUCATION</span></div>
          <div className="section-heading"><h2>Learning through<br /><span>doing.</span></h2></div>
          <div className="timeline">
            <article><div className="timeline-date">2025</div><div><span className="timeline-label">ORGANIZATION</span><h3>Tera Esports — ITERA</h3><h4>Head of Human Resources Department / Head of Resources Division</h4><p>Led people coordination and supported member development. Also contributed to the organization’s profile website and QR/barcode-based attendance system.</p></div></article>
            <article><div className="timeline-date">ONGOING</div><div><span className="timeline-label">ORGANIZATION</span><h3>HMIF — ITERA</h3><h4>Staff, Member Development Division (PSDA)</h4><p>Participated in member development activities and internal organizational programs.</p></div></article>
            <article><div className="timeline-date">2026 — PRESENT</div><div><span className="timeline-label">EDUCATION</span><h3>Institut Teknologi Sumatera</h3><h4>Bachelor’s Degree in Informatics Engineering</h4><p>Fifth-semester student exploring software development, web technologies, and practical digital solutions.</p></div></article>
          </div>
        </div>
      </section>

      <section className="contact section container" id="contact">
        <div className="section-kicker"><span>05 / CONTACT</span><span>HAVE A PROJECT IN MIND?</span></div>
        <div className="contact-panel">
          <div><span className="contact-overline">LET’S BUILD SOMETHING USEFUL</span><h2>Have an idea?<br /><span>Let’s talk.</span></h2><p>I'm interested in learning, collaborating, and building practical digital products.</p></div>
          <div className="contact-actions">
            <a href="https://github.com/Xorions" target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight /></a>
            <a href="https://www.linkedin.com/in/rakha-daffa-22a167323/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight /></a>
            <a href="https://mail.google.com/mail/u/0/?tf=cm&fs=1&to=rakhatama256@gmail.com" target="_blank" rel="noreferrer"><Mail /> Email <ArrowUpRight /></a>
          </div>
        </div>
        <footer><a className="brand" href="#home">RAKHA<span>.</span></a><span>DESIGNED & BUILT WITH CURIOSITY · 2026</span><a href="#home">BACK TO TOP ↑</a></footer>
      </section>
    </main>
  )
}

export default App
