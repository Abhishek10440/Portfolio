import './Experience.css'

const experiences = [
  {
    role: 'Junior .NET & Web Developer',
    company: 'Cloud Website Solutions (Prerak InfoTech)',
    period: 'Oct 2026 – Present',
    badge: 'Current Role',
    bullets: [
      'Build and maintain ASP.NET and Shopify e-commerce platforms for US, UK, and Canada jewelry clients.',
      'Develop dynamic Shopify Liquid sections, seasonal/event landing pages, and JSON-LD Product Schema for SEO.',
      'Diagnose and resolve front-end, backend, and checkout bugs in live production stores.',
    ],
    tags: ['ASP.NET', 'C#', 'Shopify Liquid', 'JSON-LD SEO', 'Production Debugging'],
  },
  {
    role: 'Web Developer Intern',
    company: 'QuantMentor',
    period: 'June 2026 – Sep 2026',
    badge: 'Internship',
    bullets: [
      'Built responsive full-stack features and integrated REST APIs using React.js and Node.js.',
      'Collaborated with the engineering team on UI enhancements and agile sprint deliverables.',
    ],
    tags: ['React.js', 'Node.js', 'REST APIs', 'Agile Sprints'],
  },
]

const highlights = [
  {
    title: 'International E-Commerce Delivery',
    desc: 'Shipping production storefronts and custom Liquid sections across US, UK, and Canada client markets.',
  },
  {
    title: 'Full-Stack SaaS & AI Integration',
    desc: 'Co-developed multi-module SaaS systems (viharSync) and Gemini / XAI applications from architecture to deployment.',
  },
  {
    title: 'Technical SEO & Live Store Stability',
    desc: 'Implementing JSON-LD Product Schema and resolving mission-critical checkout and storefront defects.',
  },
]

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-shell">
        <div className="section-header">
          <p className="section-kicker">Career Timeline</p>
          <h2 className="section-title">Experience &amp; Highlights</h2>
          <p className="section-subtitle">
            Hands-on production engineering across international e-commerce storefronts,
            ASP.NET systems, and full-stack JavaScript applications.
          </p>
        </div>

        <div className="exp-timeline">
          {experiences.map((exp, index) => (
            <article className="exp-item" key={exp.company}>
              <div className="exp-marker" aria-hidden="true">
                <span className={`exp-dot ${index === 0 ? 'exp-dot-active' : ''}`}></span>
                <span className="exp-stem"></span>
              </div>

              <div className="exp-card">
                <div className="exp-card-top">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-company">{exp.company}</p>
                  </div>
                  <div className="exp-meta">
                    <span className={`exp-badge ${index === 0 ? 'exp-badge-current' : ''}`}>
                      {exp.badge}
                    </span>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                </div>

                <ul className="exp-bullets">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span className="exp-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="highlights-grid" aria-label="Engineering highlights">
          {highlights.map((item) => (
            <div className="highlight-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
