import React from 'react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      company: 'AK Info Park',
      role: 'Data Analysis Intern',
      period: 'Jun 2025 – Aug 2025',
      description: 'Built interactive business dashboards and analyzed datasets to support data-driven decision making.',
      achievements: [
        'Built interactive business dashboards using Power BI',
        'Cleaned, transformed, and analyzed datasets using Python and Pandas',
        'Created visual reports to support data-driven decision making',
        'Worked with Excel and SQL for data preparation and analysis'
      ],
      techStack: ['Power BI', 'Python', 'Pandas', 'NumPy', 'Excel', 'SQL']
    },
    {
      company: 'Byte Bash Technologies',
      role: 'Software Developer Intern',
      period: 'Sep 2025 – Present',
      description: 'Built core features for the Vitrak Logistics Platform, improving logistics workflows and user experience.',
      achievements: [
        'Implemented real-time tracking using Supabase Realtime and geospatial functionalities with Google Maps APIs',
        'Developed features for Emotion AI using RAG pipelines and contextual memory systems',
        'Contributed to React Native and NestJS applications, enhancing platform functionality, performance, and user experience',
        'Worked with Supabase Authentication and backend services to support scalable application workflows'
      ],
      techStack: ['React Native', 'Node.js', 'NestJS', 'Supabase', 'PostgreSQL', 'MongoDB', 'Google Maps API', 'Stripe', 'Twilio', 'Git', 'GitHub', 'RAG', 'Supabase Realtime']
    },
    {
      company: 'J3 Soft Solutions',
      role: 'Software Engineering Intern',
      period: 'Jan 2026 – Present',
      description: 'Contributed to the development of DoctAI, an AI-powered healthcare application using React Native and Python Flask, delivering medicine management and health-tech features.',
      achievements: [
        'Built and configured intelligent medicine notification and scheduling modules, enabling cron operations and time-specific medication tracking',
        'Enhanced AI-driven recommendation features through OpenAI API integration to improve personalized healthcare experiences',
        'Collaborated on backend APIs, database integration, and application testing to deliver reliable healthcare features'
      ],
      techStack: ['Python', 'Flask', 'React Native', 'OpenAI API', 'Supabase', 'PostgreSQL', 'Git', 'GitHub']
    }
  ]

  return (
    <section id="experience" className="experience">
      <h2 className="gradient-text">Work Experience</h2>
      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item glass" style={{animationDelay: `${index * 0.2}s`}}>
            <div className="timeline-marker"></div>
            <div className="timeline-content">
              <div className="exp-header">
                <div>
                  <h3>{exp.role}</h3>
                  <h4>{exp.company}</h4>
                </div>
                <span className="exp-period">{exp.period}</span>
              </div>
              <p className="exp-description">{exp.description}</p>
              <ul className="exp-achievements">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
              {exp.techStack && (
                <div className="tech-stack">
                  <span className="tech-stack-label">Tech Stack:</span>
                  <div className="tech-stack-tags">
                    {exp.techStack.map((tech, i) => (
                      <span key={i} className="skill-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
