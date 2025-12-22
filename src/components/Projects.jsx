import React from 'react'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'VITRAK Logistics Platform',
      description: 'Enhanced web and mobile-responsive UI for transport operations. Optimized user workflows and delivered feature improvements for this client-based project.',
      tech: ['React.js', 'JavaScript', 'HTML/CSS', 'REST APIs', 'Full Stack Development'],
      link: 'https://vitrak.com.sg/',
      type: 'Client Project'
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

  return (
    <section id="projects" className="projects">
      <h2 className="gradient-text">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card glass" style={{animationDelay: `${index * 0.2}s`}}>
            <div className="project-header">
              <span className="project-type">{project.type}</span>
              <div className="project-links">
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                  </a>
                )}
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                )}
              </div>
            </div>
            
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            
            <div className="project-tech">
              {project.tech.map((tech, i) => (
                <span key={i} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
