import './Education.css'

const educationItems = [
  {
    degree: 'B.Sc. in Computer Science',
    institution: 'University of Mumbai',
    period: '2023 – 2026',
    detail: 'CGPA: 7.4 / 10',
    primary: true,
  },
  {
    degree: 'HSC (Class XII)',
    institution: 'Maharashtra Board',
    period: '2023',
    detail: 'Higher Secondary Certificate',
  },
  {
    degree: 'SSC (Class X)',
    institution: 'Maharashtra Board',
    period: '2021',
    detail: 'Secondary School Certificate',
  },
]

const Education = () => {
  return (
    <section id="education" className="edu-section">
      <div className="section-shell">
        <div className="section-header">
          <p className="section-kicker">Academic Background</p>
          <h2 className="section-title">Education</h2>
        </div>

        <div className="edu-timeline">
          {educationItems.map((item) => (
            <article className={`edu-item ${item.primary ? 'edu-item-primary' : ''}`} key={item.degree}>
              <div className="edu-year">{item.period}</div>
              <div className="edu-body">
                <h3>{item.degree}</h3>
                <p className="edu-inst">{item.institution}</p>
              </div>
              <div className={`edu-badge ${item.primary ? 'edu-badge-teal' : ''}`}>
                {item.detail}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
