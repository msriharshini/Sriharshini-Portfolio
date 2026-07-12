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
    title: 'VITRAK Logistics Platform',
    description: 'Enterprise logistics platform developed for a Singapore-based client, enabling real-time shipment tracking, transport workflow optimization, and location-based services across responsive web and mobile applications.',
    link: 'https://vitrak.com.sg',
    type: 'CLIENT PROJECT',
    highlights: [
      'Built core features for the VITRAK logistics platform.',
      'Implemented real-time tracking using Supabase Realtime.',
      'Integrated Google Maps & OneMap APIs.',
      'Developed responsive web & mobile interfaces.'
    ],
    techStack: [
      { name: 'React.js', icon: 'react' },
      { name: 'React Native', icon: 'react' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'PostGIS', icon: 'postgis' },
      { name: 'Google Maps API', icon: 'googlemaps' },
      { name: 'OneMap API', icon: 'onemap' },
      { name: 'EmailJS', icon: 'emailjs' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' }
    ]
  },
  {
    title: 'INSONS AUTOMATION',
    description: 'Modern business website developed for a Singapore-based industrial engineering company, showcasing automation solutions, transportation services, industrial expertise, and digital business presence.',
    link: 'https://insonsautomation.com',
    type: 'CLIENT PROJECT',
    highlights: [
      'Developed responsive business website.',
      'Enhanced industrial service pages & UI.',
      'Integrated Google Maps & OneMap services.',
      'Improved client digital presence.'
    ],
    techStack: [
      { name: 'React.js', icon: 'react' },
      { name: 'Google Maps API', icon: 'googlemaps' },
      { name: 'OneMap API', icon: 'onemap' },
      { name: 'EmailJS', icon: 'emailjs' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' }
    ]
  },
  {
    title: 'Emotion AI',
    description: 'AI-powered conversational platform focused on contextual memory, intelligent interactions, and emotion-aware responses. Built using Retrieval-Augmented Generation (RAG) pipelines and memory-driven AI architecture to deliver personalized, context-aware conversations.',
    link: null,
    type: 'AI PLATFORM',
    highlights: [
      'Developed AI-powered contextual memory features.',
      'Built RAG-based intelligent response workflows.',
      'Enhanced personalized AI conversations.',
      'Contributed to scalable AI platform development.'
    ],
    techStack: [
      { name: 'React Native', icon: 'react' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'NestJS', icon: 'nestjs' },
      { name: 'Python', icon: 'python' },
      { name: 'RAG', icon: 'rag' },
      { name: 'OpenAI API', icon: 'openai' },
      { name: 'Supabase', icon: 'supabase' },
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' }
    ]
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
    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" />
          <path d="M12 12L2 7l10-5 10 5-10 5z" />
          <path d="M12 12v10" />
        </svg>
      )
    case 'nestjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="5" r="3" />
          <path d="M5 19l7-14 7 14" />
          <circle cx="12" cy="19" r="3" />
        </svg>
      )
    case 'postgis':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <ellipse cx="12" cy="8" rx="7" ry="5" />
          <path d="M12 13v9" />
          <path d="M8 18l4 2 4-2" />
          <circle cx="12" cy="5" r="2" />
        </svg>
      )
    case 'googlemaps':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <path d="M12 22s-8-6-8-12a8 8 0 0 1 16 0c0 6-8 12-8 12z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      )
    case 'onemap':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" />
        </svg>
      )
    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <ellipse cx="12" cy="14" rx="8" ry="6" />
          <path d="M12 2v12l-4 2" />
          <path d="M12 14l4 2" />
          <path d="M12 8l-3 1.5v3L12 14l3-1.5v-3L12 8z" />
        </svg>
      )
    case 'rag':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <circle cx="12" cy="6" r="3" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="18" r="3" />
          <path d="M12 9v4l-3 3" />
          <path d="M12 13l3 3" />
          <path d="M6 15v3" />
          <path d="M18 15v3" />
        </svg>
      )
    case 'emailjs':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="M22 4l-10 8L2 4" />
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

  const [vitrakSpotlight, setVitrakSpotlight] = useState({ x: 0, y: 0, opacity: 0 })
  const vitrakCardRef = useRef(null)

  const [insonsSpotlight, setInsonsSpotlight] = useState({ x: 0, y: 0, opacity: 0 })
  const insonsCardRef = useRef(null)

  const [emotionSpotlight, setEmotionSpotlight] = useState({ x: 0, y: 0, opacity: 0 })
  const emotionCardRef = useRef(null)

  const handleVitrakMouseMove = useCallback((e) => {
    const card = vitrakCardRef.current
    if (card) {
      const rect = card.getBoundingClientRect()
      setVitrakSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        opacity: 1
      })
    }
  }, [])

  const handleVitrakMouseLeave = useCallback(() => {
    setVitrakSpotlight(prev => ({ ...prev, opacity: 0 }))
  }, [])

  const handleInsonsMouseMove = useCallback((e) => {
    const card = insonsCardRef.current
    if (card) {
      const rect = card.getBoundingClientRect()
      setInsonsSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        opacity: 1
      })
    }
  }, [])

  const handleInsonsMouseLeave = useCallback(() => {
    setInsonsSpotlight(prev => ({ ...prev, opacity: 0 }))
  }, [])

  const handleEmotionMouseMove = useCallback((e) => {
    const card = emotionCardRef.current
    if (card) {
      const rect = card.getBoundingClientRect()
      setEmotionSpotlight({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        opacity: 1
      })
    }
  }, [])

  const handleEmotionMouseLeave = useCallback(() => {
    setEmotionSpotlight(prev => ({ ...prev, opacity: 0 }))
  }, [])

  const doctai = projects[0]
  const vitrak = projects[1]
  const insons = projects[2]
  const emotionai = projects[3]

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
        <ScrollStackItem itemClassName="project-card-1 vitrak-card-wrapper">
          <div
            ref={vitrakCardRef}
            className="vitrak-card"
            onMouseMove={handleVitrakMouseMove}
            onMouseLeave={handleVitrakMouseLeave}
          >
            <div
              className="vitrak-spotlight"
              style={{
                left: vitrakSpotlight.x,
                top: vitrakSpotlight.y,
                opacity: vitrakSpotlight.opacity
              }}
            />
            <div className="vitrak-content">
              <div className="vitrak-left">
                <div className="vitrak-card-header">
                  <span className="vitrak-badge">{vitrak.type}</span>
                  <a
                    href={vitrak.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="vitrak-external-link"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>

                <h2 className="vitrak-title">
                  VITRAK <span className="vitrak-title-gradient">Logistics</span>
                </h2>

                <div className="vitrak-accent-line" />

                <p className="vitrak-description">{vitrak.description}</p>

                <div className="vitrak-highlights">
                  <h4 className="vitrak-section-title">Key Highlights</h4>
                  <ul className="vitrak-highlights-list">
                    {vitrak.highlights.map((item, i) => (
                      <li key={i} className="vitrak-highlight-item">
                        <svg className="vitrak-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="vitrak-tech-section">
                  <h4 className="vitrak-section-title">Tech Stack</h4>
                  <div className="vitrak-tech-pills">
                    {vitrak.techStack.map((tech, i) => (
                      <span key={i} className="vitrak-tech-pill">
                        <TechIcon name={tech.icon} />
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="vitrak-right">
                <div className="vitrak-illustration">
                  <div className="vitrak-illustration-bg" />
                  <div className="vitrak-glow-platform" />

                  <div className="vitrak-laptop">
                    <div className="vitrak-laptop-screen">
                      <div className="vitrak-screen-topbar">
                        <span className="vitrak-screen-logo">VITRAK</span>
                        <div className="vitrak-screen-status">LIVE</div>
                      </div>
                      <div className="vitrak-screen-body">
                        <div className="vitrak-screen-map">
                          <svg className="vitrak-route-lines" viewBox="0 0 100 80" preserveAspectRatio="none">
                            <path d="M10 60 Q30 20 50 40 T80 30" stroke="rgba(139,92,246,0.5)" strokeWidth="1.5" fill="none" strokeDasharray="3 2" />
                            <path d="M20 70 Q45 30 70 50 T90 20" stroke="rgba(139,92,246,0.3)" strokeWidth="1" fill="none" />
                            <path d="M15 40 Q35 60 55 25 T75 55" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5" fill="none" strokeDasharray="2 3" />
                            <circle cx="25" cy="50" r="2.5" fill="rgba(139,92,246,0.8)" />
                            <circle cx="55" cy="30" r="2.5" fill="rgba(139,92,246,0.8)" />
                            <circle cx="80" cy="45" r="2.5" fill="rgba(139,92,246,0.8)" />
                            <rect x="43" y="27" width="4" height="6" rx="1" fill="rgba(139,92,246,0.9)" />
                            <rect x="68" y="42" width="4" height="6" rx="1" fill="rgba(139,92,246,0.9)" />
                            <rect x="13" y="47" width="4" height="6" rx="1" fill="rgba(139,92,246,0.9)" />
                          </svg>
                          <div className="vitrak-map-grid" />
                        </div>
                        <div className="vitrak-screen-sidebar">
                          <div className="vitrak-stat-card">
                            <span className="vitrak-stat-label">Shipments</span>
                            <span className="vitrak-stat-value">128</span>
                          </div>
                          <div className="vitrak-stat-card">
                            <span className="vitrak-stat-label">Delivered</span>
                            <span className="vitrak-stat-value">94</span>
                          </div>
                          <div className="vitrak-stat-card">
                            <span className="vitrak-stat-label">In Transit</span>
                            <span className="vitrak-stat-value">34</span>
                          </div>
                          <div className="vitrak-stat-card">
                            <span className="vitrak-stat-label">Active</span>
                            <span className="vitrak-stat-value">18</span>
                          </div>
                        </div>
                      </div>
                      <div className="vitrak-screen-footer">
                        <div className="vitrak-footer-tab active" />
                        <div className="vitrak-footer-tab" />
                        <div className="vitrak-footer-tab" />
                      </div>
                    </div>
                    <div className="vitrak-laptop-base" />
                  </div>

                  <div className="vitrak-floating-icon fi-vitrak-truck">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <rect x="1" y="13" width="15" height="7" rx="2" />
                      <rect x="16" y="10" width="7" height="10" rx="2" />
                      <circle cx="5" cy="20" r="2" />
                      <circle cx="19" cy="20" r="2" />
                      <path d="M16 13h7v3h-7z" />
                      <path d="M12 13V8l3 2-3 3z" />
                    </svg>
                  </div>
                  <div className="vitrak-floating-icon fi-vitrak-package">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M12 2L2 7v10l10 5 10-5V7l-10-5z" />
                      <path d="M2 7l10 5 10-5" />
                      <path d="M12 12v10" />
                      <path d="M8 9l8-4" />
                    </svg>
                  </div>
                  <div className="vitrak-floating-icon fi-vitrak-pin">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M12 22s-8-6-8-12a8 8 0 0 1 16 0c0 6-8 12-8 12z" />
                      <circle cx="12" cy="10" r="3" />
                      <path d="M12 2v2" strokeWidth="2" />
                    </svg>
                  </div>
                  <div className="vitrak-floating-icon fi-vitrak-warehouse">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <path d="M3 21V9l9-6 9 6v12" />
                      <path d="M9 21V13h6v8" />
                      <path d="M3 21h18" />
                    </svg>
                  </div>
                  <div className="vitrak-floating-icon fi-vitrak-compass">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2v2M12 20v2M2 12h2M20 12h2" />
                      <path d="M12 6l2 6-6 2 4-8z" />
                    </svg>
                  </div>
                  <div className="vitrak-floating-icon fi-vitrak-shipment">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <rect x="6" y="4" width="12" height="16" rx="2" />
                      <path d="M2 20h20" />
                      <path d="M9 9h6M9 13h6" />
                      <path d="M12 2v8" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollStackItem>
        <ScrollStackItem itemClassName="project-card-2 insons-card-wrapper">
          <div
            ref={insonsCardRef}
            className="insons-card"
            onMouseMove={handleInsonsMouseMove}
            onMouseLeave={handleInsonsMouseLeave}
          >
            <div
              className="insons-spotlight"
              style={{
                left: insonsSpotlight.x,
                top: insonsSpotlight.y,
                opacity: insonsSpotlight.opacity
              }}
            />
            <div className="insons-content">
              <div className="insons-left">
                <div className="insons-card-header">
                  <span className="insons-badge">{insons.type}</span>
                  <a
                    href={insons.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="insons-external-link"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                </div>

                <h2 className="insons-title">
                  INSONS <span className="insons-title-gradient">Automation</span>
                </h2>

                <div className="insons-accent-line" />

                <p className="insons-description">{insons.description}</p>

                <div className="insons-highlights">
                  <h4 className="insons-section-title">Key Highlights</h4>
                  <ul className="insons-highlights-list">
                    {insons.highlights.map((item, i) => (
                      <li key={i} className="insons-highlight-item">
                        <svg className="insons-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="insons-tech-section">
                  <h4 className="insons-section-title">Tech Stack</h4>
                  <div className="insons-tech-pills">
                    {insons.techStack.map((tech, i) => (
                      <span key={i} className="insons-tech-pill">
                        <TechIcon name={tech.icon} />
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="insons-right">
                <div className="insons-illustration">
                  <div className="insons-illustration-bg" />
                  <div className="insons-glow-platform" />

                  <div className="insons-monitor">
                    <div className="insons-monitor-screen">
                      <div className="insons-screen-topbar">
                        <span className="insons-screen-logo">INSONS</span>
                        <div className="insons-screen-status">AUTOMATION</div>
                      </div>
                      <div className="insons-screen-body">
                        <div className="insons-screen-hero">
                          <div className="insons-hero-content">
                            <span className="insons-hero-title">Engineering</span>
                            <span className="insons-hero-sub">Excellence</span>
                          </div>
                        </div>
                        <div className="insons-screen-cards">
                          <div className="insons-service-card sc-card-auto" />
                          <div className="insons-service-card sc-card-transport" />
                          <div className="insons-service-card sc-card-industrial" />
                        </div>
                        <div className="insons-screen-sidebar">
                          <div className="insons-stat-card">
                            <span className="insons-stat-label">Projects</span>
                            <span className="insons-stat-value">50+</span>
                          </div>
                          <div className="insons-stat-card">
                            <span className="insons-stat-label">Clients</span>
                            <span className="insons-stat-value">30+</span>
                          </div>
                          <div className="insons-stat-card">
                            <span className="insons-stat-label">Years</span>
                            <span className="insons-stat-value">12+</span>
                          </div>
                        </div>
                      </div>
                      <div className="insons-screen-footer">
                        <div className="insons-footer-tab active" />
                        <div className="insons-footer-tab" />
                        <div className="insons-footer-tab" />
                      </div>
                    </div>
                    <div className="insons-monitor-stand" />
                    <div className="insons-monitor-base" />
                  </div>

                  <div className="insons-floating-icon fi-insons-gear">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
                    </svg>
                  </div>
                  <div className="insons-floating-icon fi-insons-factory">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <path d="M3 21V9l4-3v6l4-3v6l4-3v6l4-3v9" />
                      <path d="M3 21h18" />
                      <path d="M9 12v3M15 9v3" />
                    </svg>
                  </div>
                  <div className="insons-floating-icon fi-insons-robot">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <rect x="4" y="18" width="16" height="4" rx="1" />
                      <path d="M8 18v-4l4-2 4 2v4" />
                      <circle cx="12" cy="8" r="4" />
                    </svg>
                  </div>
                  <div className="insons-floating-icon fi-insons-blueprint">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <line x1="3" y1="9" x2="21" y2="9" />
                      <line x1="3" y1="15" x2="21" y2="15" />
                      <line x1="9" y1="3" x2="9" y2="21" />
                      <line x1="15" y1="3" x2="15" y2="21" />
                    </svg>
                  </div>
                  <div className="insons-floating-icon fi-insons-chart">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <line x1="4" y1="20" x2="20" y2="20" />
                      <rect x="6" y="14" width="3" height="6" rx="0.5" />
                      <rect x="10.5" y="8" width="3" height="12" rx="0.5" />
                      <rect x="15" y="10" width="3" height="10" rx="0.5" />
                    </svg>
                  </div>
                  <div className="insons-floating-icon fi-insons-globe">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <circle cx="12" cy="12" r="10" />
                      <ellipse cx="12" cy="12" rx="5" ry="10" />
                      <path d="M2 12h20" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollStackItem>
        <ScrollStackItem itemClassName="project-card-3 emotion-card-wrapper">
          <div
            ref={emotionCardRef}
            className="emotion-card"
            onMouseMove={handleEmotionMouseMove}
            onMouseLeave={handleEmotionMouseLeave}
          >
            <div
              className="emotion-spotlight"
              style={{
                left: emotionSpotlight.x,
                top: emotionSpotlight.y,
                opacity: emotionSpotlight.opacity
              }}
            />
            <div className="emotion-content">
              <div className="emotion-left">
                <div className="emotion-card-header">
                  <span className="emotion-badge">{emotionai.type}</span>
                </div>

                <h2 className="emotion-title">
                  <span className="emotion-title-gradient">Emotion</span> AI
                </h2>

                <div className="emotion-accent-line" />

                <p className="emotion-description">{emotionai.description}</p>

                <div className="emotion-highlights">
                  <h4 className="emotion-section-title">Key Highlights</h4>
                  <ul className="emotion-highlights-list">
                    {emotionai.highlights.map((item, i) => (
                      <li key={i} className="emotion-highlight-item">
                        <svg className="emotion-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="14" height="14">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="emotion-tech-section">
                  <h4 className="emotion-section-title">Tech Stack</h4>
                  <div className="emotion-tech-pills">
                    {emotionai.techStack.map((tech, i) => (
                      <span key={i} className="emotion-tech-pill">
                        <TechIcon name={tech.icon} />
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="emotion-right">
                <div className="emotion-illustration">
                  <div className="emotion-illustration-bg" />
                  <div className="emotion-glow-platform" />

                  <div className="emotion-neural-core">
                    <div className="emotion-neural-glow" />
                    <div className="emotion-brain-container">
                      <svg className="emotion-brain-svg" viewBox="0 0 100 100" width="44" height="44">
                        <path d="M50 15C35 15 22 25 22 40c0 8 3 15 8 20l-6 15 18-8c5 2 10 3 16 3 14 0 26-10 28-23l-8-4c2-5 2-10 0-15l8-4C76 22 64 15 50 15z" fill="rgba(139,92,246,0.15)" stroke="rgba(139,92,246,0.5)" strokeWidth="1.5" />
                        <path d="M38 45c0 0 4-8 12-8s12 8 12 8" stroke="rgba(139,92,246,0.35)" strokeWidth="1" fill="none" />
                        <path d="M42 48c0 0 2-4 8-4s8 4 8 4" stroke="rgba(139,92,246,0.25)" strokeWidth="0.8" fill="none" />
                        <circle cx="38" cy="40" r="2" fill="rgba(139,92,246,0.7)" />
                        <circle cx="62" cy="40" r="2" fill="rgba(139,92,246,0.7)" />
                      </svg>
                    </div>
                    <svg className="emotion-neural-nodes" viewBox="0 0 120 120" width="100%" height="100%">
                      <circle cx="20" cy="25" r="2.5" fill="rgba(139,92,246,0.8)" />
                      <circle cx="100" cy="25" r="2.5" fill="rgba(139,92,246,0.8)" />
                      <circle cx="15" cy="80" r="2.5" fill="rgba(139,92,246,0.8)" />
                      <circle cx="105" cy="80" r="2.5" fill="rgba(139,92,246,0.8)" />
                      <circle cx="60" cy="10" r="2.5" fill="rgba(167,139,250,0.7)" />
                      <circle cx="60" cy="110" r="2.5" fill="rgba(167,139,250,0.7)" />
                      <circle cx="35" cy="55" r="1.5" fill="rgba(196,181,253,0.5)" />
                      <circle cx="85" cy="55" r="1.5" fill="rgba(196,181,253,0.5)" />
                      <path d="M20 25 Q40 15 60 10" stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" />
                      <path d="M60 10 Q80 15 100 25" stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" />
                      <path d="M20 25 Q30 40 35 55" stroke="rgba(139,92,246,0.2)" strokeWidth="0.8" fill="none" strokeDasharray="2 3" />
                      <path d="M100 25 Q90 40 85 55" stroke="rgba(139,92,246,0.2)" strokeWidth="0.8" fill="none" strokeDasharray="2 3" />
                      <path d="M20 25 Q15 50 15 80" stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" />
                      <path d="M100 25 Q105 50 105 80" stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" />
                      <path d="M15 80 Q35 95 60 110" stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" />
                      <path d="M105 80 Q85 95 60 110" stroke="rgba(139,92,246,0.25)" strokeWidth="1" fill="none" />
                    </svg>
                    <div className="emotion-chat-interface">
                      <div className="emotion-chat-msg received">What is AI?</div>
                      <div className="emotion-chat-msg sent">AI mimics human intelligence.</div>
                      <div className="emotion-chat-msg received typing">
                        <span className="emotion-type-dot" />
                        <span className="emotion-type-dot" />
                        <span className="emotion-type-dot" />
                      </div>
                    </div>
                  </div>

                  <div className="emotion-floating-icon fi-emotion-brain">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="20" height="20">
                      <path d="M12 2a5 5 0 0 0-5 5c0 2.5 1 3.5 1 5s-1 2.5-1 5a5 5 0 0 0 10 0c0-2.5-1-3.5-1-5s1-2.5 1-5a5 5 0 0 0-5-5z" />
                      <line x1="12" y1="7" x2="12" y2="12" />
                      <line x1="12" y1="12" x2="15" y2="15" />
                    </svg>
                  </div>
                  <div className="emotion-floating-icon fi-emotion-chat">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div className="emotion-floating-icon fi-emotion-sparkle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <path d="M12 2l1.5 5.5L19 8l-5.5 2.5L12 16l-1.5-5.5L5 8l5.5-2.5L12 2z" />
                      <path d="M12 16v6" />
                      <path d="M9 19h6" />
                    </svg>
                  </div>
                  <div className="emotion-floating-icon fi-emotion-memory">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <rect x="4" y="4" width="16" height="16" rx="2" />
                      <line x1="4" y1="10" x2="20" y2="10" />
                      <line x1="10" y1="4" x2="10" y2="20" />
                      <line x1="14" y1="4" x2="14" y2="20" />
                    </svg>
                  </div>
                  <div className="emotion-floating-icon fi-emotion-hologram">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="18" height="18">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 22c0-4 4-8 8-8s8 4 8 8" />
                      <circle cx="12" cy="20" r="2" fill="rgba(139,92,246,0.3)" />
                    </svg>
                  </div>
                  <div className="emotion-floating-icon fi-emotion-network">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                      <circle cx="6" cy="6" r="2.5" />
                      <circle cx="18" cy="6" r="2.5" />
                      <circle cx="12" cy="18" r="2.5" />
                      <line x1="8" y1="7.5" x2="10.5" y2="16" />
                      <line x1="16" y1="7.5" x2="13.5" y2="16" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollStackItem>
      </ScrollStack>
    </section>
  )
}

export default Projects
