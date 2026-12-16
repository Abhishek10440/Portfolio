import { useState } from 'react'
import Card from '../Card/Card'
import './Projects.css'

const categories = ['All', 'SaaS & Full-Stack', 'AI & ML', 'Client & E-Commerce']

const projects = [
  {
    title: 'viharSync — SaaS Society Management Platform (Web & Mobile)',
    category: 'SaaS & Full-Stack',
    featured: true,
    description:
      'Multi-module SaaS platform for residential societies covering automated monthly maintenance billing, member management, expenses, commercial tenant billing, online/offline payment tracking, and instant receipt generation.',
    tech: ['Next.js', 'React', 'Mobile App', 'Full-Stack SaaS'],
    links: [
      { label: 'Live Site', url: 'https://viharsync.com/', type: 'live' },
      { label: 'Frontend Repo', url: 'https://github.com/F1V1PROJ/societymanagement-frontend', type: 'github' },
      { label: 'Mobile Repo', url: 'https://github.com/F1V1PROJ/SocietyManagement-Mobile', type: 'github' },
    ],
  },
  {
    title: 'SilentGuard — Emergency Safety & Digital Legacy Platform',
    category: 'SaaS & Full-Stack',
    featured: true,
    description:
      'Dual-module emergency safety and digital legacy platform featuring an SOS panic trigger, 3-missed-call native Android detector, live GPS sharing, encrypted legacy vault, and AI safety assistant.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Supabase', 'Capacitor (Android)'],
    links: [
      { label: 'Live Demo', url: 'https://silent-guard-ten.vercel.app/auth', type: 'live' },
      { label: 'GitHub', url: 'https://github.com/Abhishek10440/SilentGuard', type: 'github' },
    ],
  },
  {
    title: 'Gemini AI Chatbot (Chat-bot-react)',
    category: 'AI & ML',
    description:
      'Multi-session conversational AI chatbot powered by Google Gemini 2.5 Flash (@google/genai), featuring a chat history sidebar and an Express + MongoDB backend for storing Q&A threads.',
    tech: ['React.js', 'Gemini API (@google/genai)', 'Node.js', 'Express', 'MongoDB'],
    links: [
      { label: 'Live Demo', url: 'https://chat-bot-react-lake.vercel.app/', type: 'live' },
      { label: 'GitHub', url: 'https://github.com/Abhishek10440/Chat-bot-react', type: 'github' },
    ],
  },
  {
    title: 'GoDDell Store — Full-Stack E-Commerce Platform',
    category: 'Client & E-Commerce',
    description:
      'Full-stack e-commerce application for homemade and ethnic products featuring product catalog management, cart state, backend REST APIs, and integrated payment gateway checkout.',
    tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    links: [
      { label: 'Live Demo', url: 'https://go-d-dell-store.vercel.app/', type: 'live' },
      { label: 'GitHub', url: 'https://github.com/Abhishek10440/GoDDell-Store', type: 'github' },
    ],
  },
  {
    title: 'Mumbai Man Packers & Movers — Production Business Website',
    category: 'Client & E-Commerce',
    description:
      'Responsive, mobile-first production website deployed on a custom domain, optimized for fast load times and actively driving paid digital ad traffic for business lead generation.',
    tech: ['React.js', 'Tailwind CSS', 'Custom Domain'],
    links: [
      { label: 'Live Site', url: 'https://mumbaimanpackers.com/', type: 'live' },
      { label: 'GitHub', url: 'https://github.com/Abhishek10440/Mumbai-MEN', type: 'github' },
    ],
  },
  {
    title: 'XAI Healthcare Demonstrator',
    category: 'AI & ML',
    description:
      'Machine learning healthcare prediction demonstrator applying Explainable AI (XAI) techniques and visualizations so non-technical users can transparently interpret model predictions.',
    tech: ['Python', 'Machine Learning', 'Explainable AI (XAI)'],
    links: [
      { label: 'GitHub', url: 'https://github.com/Abhishek10440/XAI-Healthcare-Demonstrator', type: 'github' },
    ],
  },
]

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="projects-section">
      <div className="section-shell">
        <div className="projects-header">
          <div className="section-header projects-heading-wrap">
            <p className="section-kicker">Selected Work</p>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Production SaaS platforms, full-stack e-commerce applications, live client
              websites, and AI-powered tools.
            </p>
          </div>

          <div className="project-filters" role="group" aria-label="Filter projects by category">
            {categories.map((category) => {
              const count =
                category === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  className={`filter-tab ${activeCategory === category ? 'filter-tab-active' : ''}`}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  <span>{category}</span>
                  <span className="filter-count">{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <Card key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
