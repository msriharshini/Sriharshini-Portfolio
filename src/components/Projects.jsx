import { useState, useRef, useCallback } from 'react'
import ScrollStack, { ScrollStackItem } from './ReactBits/ScrollStack'
import './Projects.css'

const projects = [
  {
    title: 'DoctAI',
    description: 'AI-powered healthcare application featuring medicine management, intelligent medication reminders, dosage tracking and personalized AI recommendations to improve medication adherence.',
    link: '#',
    type: 'AI Healthcare App',
    highlights: [
      'Intelligent medicine reminders',
      'Medicine scheduling modules',
      'Personalized AI recommendations',
      'Dosage tracking',
      'Flask backend APIs',
      'React Native mobile application'
    ],
    techStack: [
      { name: 'React Native', icon: 'react' },
      { name: 'Python', icon: 'python' },
      { name: 'Flask', icon: 'flask' },
      { name: 'OpenAI API', icon: 'openai' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' }
    ]
  },
  {
    title: 'Email Automation & AI Agent',
    description: 'Built intelligent email automation workflows using n8n with AI agent integration to reduce manual effort. Features instant notification triggers and automated response handling for seamless communication.',
    tech: ['n8n', 'Node.js', 'Gmail API', 'AI Integration'],
    github: '#',
    type: 'AI & Automation'
  },
  {
    title: 'Fast Google Drive Uploader',
    description: 'High-performance upload system using Google Drive API. Built with Flask for backend processing, enabling rapid file transfers and streamlined cloud storage operations with secure authentication.',
    tech: ['Python', 'Flask', 'Google Drive API'],
    github: '#',
    type: 'Web App'
  }
]

const TechIcon = ({ name }) => {
  switch (name) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="12" r="2.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" strokeDasharray="3 2" />
          <ellipse cx="12" cy="12" rx="4" ry="10" strokeDasharray="3 2" />
        </svg>
      )
    case 'python':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <path d="M12 2C8 2 8 4 8 6v2h8V6c0-2 0-4-4-4z" />
          <path d="M16 10H8c-2 0-4 2-4 4v2c0 2 2 4 4 4h2v-2" />
          <path d="M12 22c4 0 4-2 4-4v-2H8v2c0 2 0 4 4 4z" />
          <path d="M8 6H6c-2 0-4 2-4 4" />
          <path d="M16 6h2c2 0 4 2 4 4" />
        </svg>
      )
    case 'flask':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <path d="M12 3v18" />
          <path d="M8 7l4-4 4 4" />
          <path d="M6 12l6-6 6 6" />
        </svg>
      )
    case 'openai':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      )
    case 'supabase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <path d="M4 14l8-12v8l8-4-8 12v-8l-8 4z" />
        </svg>
      )
    case 'postgres':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <ellipse cx="12" cy="8" rx="8" ry="6" />
          <path d="M12 14v8" />
          <path d="M8 18l4 2 4-2" />
        </svg>
      )
    case 'git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="6" cy="6" r="2" />
          <circle cx="18" cy="18" r="2" />
          <path d="M6 8v8l12 2" />
          <path d="M6 16l6-6" />
        </svg>
      )
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
        </svg>
      )
    default:
      return null
  }
}

const Projects = () => {
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0, opacity: 0 })
  const doctaiCardRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const card = doctaiCardRef.current
    if (card) {
      const rect = card.getBoundingClientRect()
      setSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        opacity: 1
      })
    }
  }, [])

  const handleMouseLeave = useCallback(() => {
    setSpotlight(prev => ({ ...prev, opacity: 0 }))
  }, [])

  const doctai = projects[0]

  return (
    <section id="projects" className="projects">
      <h2 className="gradient-text">Featured Projects</h2>
      <ScrollStack
        useWindowScroll
        itemDistance={200}
        itemStackDistance={30}
        stackPosition="20%"
        baseScale={0.85}
        className="projects-scroll-stack"
      >
        <ScrollStackItem itemClassName="project-card-0 doctai-card-wrapper">
          <div
            ref={doctaiCardRef}
            className="doctai-card"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="doctai-spotlight"
              style={{
                left: spotlight.x,
                top: spotlight.y,
                opacity: spotlight.opacity
              }}
            />
            <div className="doctai-content">
              <div className="doctai-left">
                <div className="doctai-card-header">
                  <span className="doctai-badge">{doctai.type}</span>
                  <a
                    href={doctai.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="doctai-external-link"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>

                <h2 className="doctai-title">
                  <span className="doctai-title-gradient">Doct</span>AI
                </h2>

                <div className="doctai-accent-line" />

                <p className="doctai-description">{doctai.description}</p>

                <div className="doctai-highlights">
                  <h4 className="doctai-section-title">Key Highlights</h4>
                  <ul className="doctai-highlights-list">
                    {doctai.highlights.map((item, i) => (
                      <li key={i} className="doctai-highlight-item">
                        <svg className="doctai-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="doctai-tech-section">
                  <h4 className="doctai-section-title">Tech Stack</h4>
                  <div className="doctai-tech-pills">
                    {doctai.techStack.map((tech, i) => (
                      <span key={i} className="doctai-tech-pill">
                        <TechIcon name={tech.icon} />
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="doctai-right">
                <div className="doctai-illustration">
                  <div className="doctai-illustration-bg" />
                  <div className="doctai-glow-platform" />

                  <div className="doctai-phone">
                    <div className="doctai-phone-frame">
                      <div className="doctai-phone-notch" />
                      <div className="doctai-phone-screen">
                        <div className="doctai-dash-header">
                          <span className="doctai-dash-title">Medications</span>
                          <span className="doctai-dash-day">Today</span>
                        </div>
                        <div className="doctai-dash-list">
                          <div className="doctai-dash-item">
                            <div className="doctai-dash-pill pill-blue" />
                            <div className="doctai-dash-info">
                              <span className="doctai-dash-name">Aspirin</span>
                              <span className="doctai-dash-dose">100mg &middot; 8:00 AM</span>
                            </div>
                          </div>
                          <div className="doctai-dash-item">
                            <div className="doctai-dash-pill pill-green" />
                            <div className="doctai-dash-info">
                              <span className="doctai-dash-name">Metformin</span>
                              <span className="doctai-dash-dose">500mg &middot; 12:30 PM</span>
                            </div>
                          </div>
                          <div className="doctai-dash-item">
                            <div className="doctai-dash-pill pill-orange" />
                            <div className="doctai-dash-info">
                              <span className="doctai-dash-name">Vitamin D</span>
                              <span className="doctai-dash-dose">1000 IU &middot; 6:00 PM</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="doctai-floating-icon fi-pill">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <rect x="7" y="2" width="10" height="20" rx="5" />
                    </svg>
                  </div>
                  <div className="doctai-floating-icon fi-calendar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                    </svg>
                  </div>
                  <div className="doctai-floating-icon fi-heartbeat">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </div>
                  <div className="doctai-floating-icon fi-brain">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <path d="M12 2a5 5 0 0 0-5 5c0 2.5 1 3.5 1 5s-1 2.5-1 5a5 5 0 0 0 10 0c0-2.5-1-3.5-1-5s1-2.5 1-5a5 5 0 0 0-5-5z" />
                      <line x1="12" y1="7" x2="12" y2="12" />
                      <line x1="12" y1="12" x2="15" y2="15" />
                    </svg>
                  </div>
                  <div className="doctai-floating-icon fi-bottle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M10 2h4v4c0 1 .5 2 1 3s1 2 1 3v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-8c0-1 .5-2 1-3s1-2 1-3V2z" />
                    </svg>
                  </div>
                  <div className="doctai-floating-icon fi-bell">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollStackItem>

        {projects.slice(1).map((project, index) => (
          <ScrollStackItem key={index + 1} itemClassName={`project-card-${index + 1}`}>
            <div className="project-scroll-card">
              <div className="project-scroll-header">
                <span className="project-scroll-type">{project.type}</span>
                <div className="project-scroll-links">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-scroll-link">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                        <polyline points="15 3 21 3 21 9"></polyline>
                        <line x1="10" y1="14" x2="21" y2="3"></line>
                      </svg>
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-scroll-link">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-scroll-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="project-scroll-tag">{tech}</span>
                ))}
              </div>
            </div>
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  )
}

export default Projects
