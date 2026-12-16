import './Card.css'

const ExternalIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.64-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
  </svg>
)

const Card = ({ project }) => {
  const { title, category, description, tech, links, featured } = project

  return (
    <article className={`project-card ${featured ? 'project-card-featured' : ''}`}>
      <div className="project-card-top">
        <div className="project-badges">
          <span className="project-category">{category}</span>
          {featured ? <span className="project-featured-pill">Featured</span> : null}
        </div>
        {links.some((link) => link.type === 'live') ? (
          <span className="project-live-pill">
            <span className="live-dot" aria-hidden="true"></span>
            Live
          </span>
        ) : (
          <span className="project-code-pill">Repository</span>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        <div className="project-tech-list" aria-label="Technologies used">
          {tech.map((item) => (
            <span className="project-tech-tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="project-actions">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`proj-btn ${link.type === 'live' ? 'proj-btn-primary' : 'proj-btn-ghost'}`}
          >
            {link.type === 'live' ? <ExternalIcon /> : <GitHubIcon />}
            <span>{link.label}</span>
          </a>
        ))}
      </div>
    </article>
  )
}

export default Card
