import { useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import ParticleBackground from '../ParticleBackground/ParticleBackground'
import './Home.css'

const coreStack = [
  'ASP.NET & C#',
  'Shopify (Liquid)',
  'Next.js & React.js',
  'Node.js & Express',
  'Technical SEO (JSON-LD)',
  'AI / LLM Workflows',
]

const trustStrip = [
  'US, UK & Canada E-Commerce',
  'ASP.NET & Shopify Liquid',
  'Next.js SaaS & AI Workflows',
]

const Home = () => {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('abhishekshah15137@gmail.com')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = 'mailto:abhishekshah15137@gmail.com'
    }
  }

  return (
    <header id="home" className="home-header">
      <ParticleBackground />
      <div className="hero-glow hero-glow-teal" aria-hidden="true"></div>
      <div className="hero-glow hero-glow-violet" aria-hidden="true"></div>

      <div className="section-shell home-container">
        <div className="lefthome">
          <div className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true"></span>
            Available for Full-Stack, .NET &amp; Shopify Engineering Roles
          </div>

          <h1 className="hero-name">Abhishek Gupta</h1>

          <p className="hero-headline">
            Full-Stack &amp; .NET Web Developer | Shopify &amp; AI Workflows
          </p>

          <div className="hero-typing" aria-live="polite">
            <span className="typing-prefix">Specializing in</span>
            <TypeAnimation
              sequence={[
                'International ASP.NET & Shopify Platforms',
                2000,
                'Scalable Next.js & React SaaS Apps',
                2000,
                'AI Agents, LLM APIs & Technical SEO',
                2000,
              ]}
              speed={52}
              deletionSpeed={40}
              cursor={true}
              repeat={Infinity}
            />
          </div>

          <p className="hero-pitch">
            Production experience building and maintaining international e-commerce
            platforms (US, UK, Canada) on ASP.NET and Shopify alongside scalable
            Next.js SaaS applications and AI-powered web tools.
          </p>

          <div className="home-ctas">
            <a className="btn" href="#projects">
              View Projects
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
            <a
              className="btn btn-ghost btn-resume"
              href="/Abhishek_Gupta_Resume.pdf"
              download="Abhishek_Gupta_Resume.pdf"
            >
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download Resume
            </a>
          </div>

          <div className="hero-bottom-bar">
            <div className="socials" aria-label="Social and direct contact links">
              <a
                aria-label="LinkedIn profile"
                title="LinkedIn"
                href="https://www.linkedin.com/in/abhishek-gupta-932bb53a1/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.5 8.5H3.2V19h3.3V8.5ZM4.85 3A1.93 1.93 0 1 0 4.85 6.85 1.93 1.93 0 0 0 4.85 3ZM20.8 13.1c0-3.16-1.69-4.63-3.94-4.63-1.82 0-2.63 1-3.08 1.7V8.5h-3.3V19h3.3v-5.2c0-1.37.26-2.7 1.96-2.7 1.68 0 1.7 1.57 1.7 2.8V19h3.36v-5.9Z" />
                </svg>
              </a>

              <a
                aria-label="GitHub profile"
                title="GitHub"
                href="https://github.com/Abhishek10440"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
                </svg>
              </a>

              <a
                aria-label="Send email to abhishekshah15137@gmail.com"
                title="Email"
                href="mailto:abhishekshah15137@gmail.com"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <polyline points="3 7 12 13 21 7" />
                </svg>
              </a>

              <a
                aria-label="Call +91 9833497153"
                title="Phone"
                href="tel:+919833497153"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
            </div>

            <div className="hero-trust-strip" aria-label="Core delivery domains">
              {trustStrip.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>

        <aside className="righthome" aria-label="Developer overview">
          <div className="hero-card">
            <div className="hero-card-header">
              <div className="window-dots" aria-hidden="true">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span className="hero-card-tag">production-profile.tsx</span>
            </div>

            <div className="hero-card-body">
              <div className="snapshot-row">
                <span className="snapshot-label">Current Role</span>
                <span className="snapshot-value">Junior .NET &amp; Web Developer</span>
              </div>
              <div className="snapshot-row">
                <span className="snapshot-label">Client Markets</span>
                <span className="snapshot-value accent-teal">US • UK • Canada</span>
              </div>
              <div className="snapshot-row">
                <span className="snapshot-label">Education</span>
                <span className="snapshot-value">B.Sc. CS (Mumbai Univ. • 7.4 CGPA)</span>
              </div>
              <div className="snapshot-row snapshot-row-email">
                <div>
                  <span className="snapshot-label">Direct Email</span>
                  <span className="snapshot-value">abhishekshah15137@gmail.com</span>
                </div>
                <button
                  type="button"
                  className="copy-mini-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="snapshot-stack">
                <span className="snapshot-label">Core Production Stack</span>
                <div className="snapshot-pills">
                  {coreStack.map((item) => (
                    <span className="snapshot-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </header>
  )
}

export default Home
