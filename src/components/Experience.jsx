import React from 'react'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      company: 'Byte Bash Technologies',
      role: 'Developer',
      period: 'September 2025 - Present',
      description: 'Contributing to web development projects including vitrak.com.sg. Participating in technical discussions, assisting in improving workflows, and exploring new tools.',
      achievements: [
        'Enhanced UI/UX for client projects',
        'Improved development workflows',
        'Participated in code reviews and technical discussions'
      ]
    },
    {
      company: 'NXT Platform',
      role: 'Full Stack Development Intern',
      period: '2024',
      description: 'Developed modern web applications using full-stack frameworks and tools. Focused on backend development with Node.js and integrated n8n for workflow automation and API connectivity.',
      achievements: [
        'Built responsive web applications with modern frameworks',
        'Developed backend APIs using Node.js',
        'Integrated n8n workflow automation system',
        'Worked on end-to-end full-stack development'
      ]
    },
    {
      company: 'AK Info Park',
      role: 'Data Science Intern',
      period: '2024',
      location: 'Kanyakumari',
      description: 'Worked extensively with Power BI to build interactive dashboards. Learned to clean datasets, connect multiple data sources, and convert raw data into meaningful visual insights that drive decision-making.',
      achievements: [
        'Built interactive dashboards from scratch',
        'Cleaned and transformed complex datasets',
        'Connected and integrated multiple data sources',
        'Converted raw data into actionable insights'
      ]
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
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
