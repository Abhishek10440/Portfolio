import './About.css'

const highlights = [
  {
    title: '.NET & Shopify E-Commerce',
    detail: 'Production storefronts for US, UK, and Canada jewelry clients with dynamic Liquid sections and live checkout debugging.',
  },
  {
    title: 'MERN & Next.js SaaS',
    detail: 'End-to-end web and mobile-ready platforms with REST APIs, billing workflows, and cloud deployment.',
  },
  {
    title: 'Technical SEO & AI Workflows',
    detail: 'JSON-LD Product Schema implementation alongside LLM API integration, AI agents, and Explainable AI.',
  },
]

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="section-shell about-grid">
        <div className="leftabout">
          <div className="circle-line" aria-hidden="true">
            <div className="circle"></div>
            <div className="line"></div>
            <div className="circle circle-violet"></div>
          </div>

          <div className="aboutdetails">
            <div className="aboutinfo">
              <p className="section-kicker">About Me</p>
              <h2 className="section-title">Engineering Web &amp; Commerce at Production Scale</h2>
              <p className="about-copy">
                I am a Full-Stack &amp; .NET Web Developer based in Mumbai, India, with a
                B.Sc. in Computer Science from the University of Mumbai (2023–2026 | CGPA: 7.4/10).
                In production, I build and maintain international e-commerce platforms for
                US, UK, and Canada clients across ASP.NET and Shopify, engineer dynamic Liquid
                templates and JSON-LD Product Schema for Technical SEO, and ship scalable
                MERN / Next.js SaaS applications and AI-driven workflows.
              </p>
            </div>

            <div className="about-meta-grid">
              <div className="about-meta-item">
                <span className="meta-label">Degree</span>
                <span className="meta-value">B.Sc. Computer Science</span>
                <span className="meta-sub">University of Mumbai • 2023–2026</span>
              </div>
              <div className="about-meta-item">
                <span className="meta-label">Academic Score</span>
                <span className="meta-value accent-teal">7.4 / 10 CGPA</span>
                <span className="meta-sub">Mumbai, Maharashtra 400101</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rightabout" aria-label="Core engineering focus">
          {highlights.map((item) => (
            <div className="rightbox" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
