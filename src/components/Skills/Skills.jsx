import './Skills.css'

const CategoryIcon = ({ type }) => {
  switch (type) {
    case 'backend':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="3" width="20" height="8" rx="2" />
          <rect x="2" y="13" width="20" height="8" rx="2" />
          <line x1="6" y1="7" x2="6.01" y2="7" />
          <line x1="6" y1="17" x2="6.01" y2="17" />
        </svg>
      )
    case 'frontend':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      )
    case 'ai':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.9 4.7L18.5 9.6l-4.6 1.9L12 16.2l-1.9-4.7L5.5 9.6l4.6-1.9L12 3z" />
          <path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16z" />
        </svg>
      )
    case 'database':
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
          <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      )
  }
}

const skillGroups = [
  {
    title: 'Backend & Frameworks',
    icon: 'backend',
    accent: 'violet',
    items: ['.NET', 'ASP.NET', 'C#', 'Node.js', 'Express.js', 'REST APIs'],
  },
  {
    title: 'Frontend & E-Commerce',
    icon: 'frontend',
    accent: 'teal',
    items: [
      'React.js',
      'Next.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Shopify (Liquid, Dynamic Sections)',
    ],
  },
  {
    title: 'AI & Automation',
    icon: 'ai',
    accent: 'violet',
    items: [
      'AI Agents & Workflows',
      'LLM API Integration',
      'Prompt Engineering',
      'Python',
      'Machine Learning',
      'Explainable AI (XAI)',
    ],
  },
  {
    title: 'Databases & Technical SEO',
    icon: 'database',
    accent: 'teal',
    items: ['MySQL', 'MongoDB', 'Technical SEO', 'JSON-LD Product Schema'],
  },
  {
    title: 'Tools & Deployment',
    icon: 'tools',
    accent: 'violet',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vercel'],
  },
]

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-shell">
        <div className="section-header">
          <p className="section-kicker">Technical Stack</p>
          <h2 className="section-title">Skills &amp; Capabilities</h2>
          <p className="section-subtitle">
            Structured across enterprise .NET &amp; e-commerce, modern React / Next.js
            frontends, AI workflows, databases, and Technical SEO.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className={`skill-card skill-card-${group.accent}`} key={group.title}>
              <div className="skill-card-head">
                <div className="skill-title-wrap">
                  <span className={`skill-icon skill-icon-${group.accent}`}>
                    <CategoryIcon type={group.icon} />
                  </span>
                  <h3>{group.title}</h3>
                </div>
                <span className="skill-count">{group.items.length}</span>
              </div>
              <div className="skill-pills">
                {group.items.map((skill) => (
                  <span className="skill-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
