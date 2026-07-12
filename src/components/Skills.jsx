import React from 'react'
import './Skills.css'

const Skills = () => {
  const skillsData = {
    'Programming': ['Python', 'Java', 'C'],
    'Frontend': ['React.js', 'React Native', 'HTML5', 'CSS3'],
    'Backend': ['Node.js', 'NestJS', 'Flask', 'REST APIs'],
    'Databases': ['Supabase', 'PostgreSQL', 'PostGIS', 'MongoDB'],
    'AI & Automation': ['OpenAI API', 'RAG', 'n8n'],
    'Tools & Cloud': ['Git', 'GitHub', 'AWS', 'Power BI', 'Excel', 'Google APIs']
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
