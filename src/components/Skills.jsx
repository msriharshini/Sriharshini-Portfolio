import React from 'react'
import './Skills.css'

const Skills = () => {
  const skillsData = {
    'Programming Languages': ['Python', 'C', 'JavaScript'],
    'Frontend': ['React.js', 'HTML5', 'CSS3', 'Responsive Design'],
    'Backend': ['Node.js', 'Flask', 'REST APIs'],
    'Database': ['PostgreSQL', 'Supabase'],
    'Tools & Technologies': ['Git & GitHub', 'Power BI', 'Excel', 'n8n Workflow'],
    'Soft Skills': ['Communication', 'Leadership', 'Problem Solving', 'Team Collaboration', 'Event Management']
  }

  return (
    <section id="skills" className="skills">
      <h2 className="gradient-text">Technical Skills</h2>
      <div className="skills-grid">
        {Object.entries(skillsData).map(([category, skills], index) => (
          <div key={index} className="skill-category glass" style={{animationDelay: `${index * 0.1}s`}}>
            <h3>{category}</h3>
            <div className="skill-tags">
              {skills.map((skill, i) => (
                <span key={i} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
