import React from 'react'
import './Education.css'

const Education = () => {
  const education = [
    {
      degree: 'B.E. Computer Science and Engineering',
      institution: 'Stella Mary\'s College of Engineering',
      location: 'Kanyakumari, Tamil Nadu',
      period: '2023 - 2027',
      cgpa: '8.69/10.0',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
        </svg>
      )
    },
    {
      degree: 'Senior Secondary (CBSE)',
      institution: 'St. Mary\'s Sr. Secondary School',
      location: 'Andaman & Nicobar Islands',
      period: 'Completed: May 2023',
      cgpa: '80%',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
        </svg>
      )
    }
  ]

  return (
    <section id="education" className="education">
      <h2 className="gradient-text">Education</h2>
      <div className="education-grid">
        {education.map((edu, index) => (
          <div key={index} className="education-card glass" style={{animationDelay: `${index * 0.2}s`}}>
            <div className="edu-icon">{edu.icon}</div>
            <div className="edu-content">
              <h3>{edu.degree}</h3>
              <h4>{edu.institution}</h4>
              <p className="edu-location">{edu.location}</p>
              <div className="edu-footer">
                <span className="edu-period">{edu.period}</span>
                <span className="edu-cgpa">{edu.cgpa}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="achievements">
        <h3 className="gradient-text">Achievements & Leadership</h3>
        <div className="achievements-grid">
          <div className="achievement-card glass">
            <div className="achievement-icon">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <h4>Captain Basher</h4>
            <p>Byte Bash Blitz Community</p>
            <span>Led coding challenges, peer mentoring, and inter-college tech events</span>
          </div>
          <div className="achievement-card glass">
            <div className="achievement-icon">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
              </svg>
            </div>
            <h4>Event Master</h4>
            <p>Badge Day - Byte Bash Blitz</p>
            <span>Coordinated event flow, managed stage activities, and ensured smooth execution</span>
          </div>
          <div className="achievement-card glass">
            <div className="achievement-icon">
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                <line x1="12" y1="19" x2="12" y2="23"></line>
                <line x1="8" y1="23" x2="16" y2="23"></line>
              </svg>
            </div>
            <h4>Toastmasters International</h4>
            <p>Active Member</p>
            <span>Served as Toastmaster of the Day. Awarded Icebreaker Badge for impactful debut speech</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
