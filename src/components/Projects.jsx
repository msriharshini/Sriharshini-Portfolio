import { useState, useRef, useCallback, useEffect } from 'react'
import ScrollStack, { ScrollStackItem } from './ReactBits/ScrollStack'
import './Projects.css'

const projects = [
  {
    title: 'DoctAI',
    description: 'AI-powered healthcare application featuring medicine management, intelligent medication reminders, dosage tracking and personalized AI recommendations to improve medication adherence.',
    link: 'https://play.google.com/store/apps/details?id=com.doctai.app',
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
    description: 'Contributed to the development of the VITRAK Logistics Website, VITRAK User App, and VITRAK Driver App, delivering real-time logistics solutions with live shipment tracking, location-based services, and workflow optimization for customers and delivery partners.',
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
    description: 'AI-powered conversational platform built using RAG pipelines and InjectMem-based contextual memory to deliver personalized, emotion-aware interactions with intelligent response generation and long-term conversational context.',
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

  useEffect(() => {
    const cards = document.querySelectorAll('.scroll-stack-card');
    if (!cards.length) return;

    const offsets = new Array(cards.length).fill(0);
    const itemStackDistance = 30;
    const stackPositionRatio = 0.2;

    const computeOffsets = () => {
      const sy = window.scrollY;
      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        offsets[i] = rect.top + sy;
      });
    };

    const applyOpacities = () => {
      const scrollY = window.scrollY;
      const stackPositionPx = stackPositionRatio * window.innerHeight;

      let activeIndex = -1;
      for (let i = 0; i < cards.length; i++) {
        if (scrollY >= offsets[i] - stackPositionPx - itemStackDistance * i) {
          activeIndex = i;
        }
      }

      cards.forEach((card, i) => {
        if (i === activeIndex) {
          card.style.opacity = '';
          return;
        }
        const depth = activeIndex - i;
        if (depth <= 0) {
          card.style.opacity = '';
        } else if (depth === 1) {
          card.style.opacity = '0.55';
        } else if (depth === 2) {
          card.style.opacity = '0.35';
        } else {
          card.style.opacity = '0.20';
        }
      });
    };

    computeOffsets();
    applyOpacities();

    window.addEventListener('scroll', applyOpacities, { passive: true });
    window.addEventListener('resize', computeOffsets);

    return () => {
      window.removeEventListener('scroll', applyOpacities);
      window.removeEventListener('resize', computeOffsets);
      cards.forEach(card => card.style.opacity = '');
    };
  }, []);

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
            <div className="doctai-content">
              <div className="doctai-left">
                <div className="doctai-card-header">
                  <span className="doctai-badge">{doctai.type}</span>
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
              </div>

              <div className="doctai-right">
                <div className="doctai-illustration">
                  <div className="doctai-illustration-bg" />
                  <div className="doctai-glow-platform" />

                  <img
                    src="/images/doctai-image.jpeg"
                    alt="DoctAI mobile application screenshot"
                    className="doctai-phone-image"
                  />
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
            <div className="vitrak-content">
              <div className="vitrak-left">
                <div className="vitrak-card-header">
                  <span className="vitrak-badge">{vitrak.type}</span>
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
              </div>

              <div className="vitrak-right">
                <div className="vitrak-illustration">
                  <div className="vitrak-illustration-bg" />
                  <div className="vitrak-glow-platform" />

                  <img
                    src="/images/vitrak.jpeg"
                    alt="VITRAK Logistics mobile application screenshot"
                    className="doctai-phone-image"
                  />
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
            <div className="insons-content">
              <div className="insons-left">
                <div className="insons-card-header">
                  <span className="insons-badge">{insons.type}</span>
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
              </div>

              <div className="insons-right">
                <div className="insons-illustration">
                  <div className="insons-illustration-bg" />
                  <div className="insons-glow-platform" />

                  <div className="insons-laptop">
                    <div className="insons-laptop-screen">
                      <img
                        src="/images/projects/insons.jpg"
                        alt="INSONS Automation website screenshot"
                        className="insons-laptop-image"
                      />
                    </div>
                    <div className="insons-laptop-base" />
                  </div>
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
              </div>

              <div className="emotion-right">
                <div className="emotion-illustration">
                  <div className="emotion-illustration-bg" />
                  <div className="emotion-glow-platform" />

                  <div className="emotion-phone">
                    <div className="emotion-phone-frame">
                      <div className="emotion-phone-notch" />
                      <img
                        src="/images/projects/emoai.jpg"
                        alt="Emotion AI mobile app screenshot"
                        className="emotion-phone-image"
                      />
                    </div>
                  </div>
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
            </div>
          </div>
        </ScrollStackItem>
      </ScrollStack>
    </section>
  )
}

export default Projects
