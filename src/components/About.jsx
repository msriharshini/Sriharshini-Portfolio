import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="gradient-text">About Me</h2>
      <div className="about-content glass">
        <div className="about-text">
          <h3>Professional Summary</h3>
          <p>
            Hi, I'm <strong>M. Sriharshini</strong>, a third-year Computer Science student who loves exploring 
            new tech and building real-world projects. I work as a <strong>Developer at ByteBash Technologies</strong>, 
            where I get hands-on experience with <strong>React, Python, and AI-based solutions</strong>.
          </p>
          <p>
            I enjoy creating useful apps, solving problems, and learning something new every day. Along the way, 
            I've also grown as a <strong>communicator and leader</strong> through roles in <strong>Byte Bash Blitz</strong> 
            and <strong>Toastmasters</strong>.
          </p>
          <p>
            I'm passionate about <strong>software development and AI</strong>, and I'm excited to keep building 
            projects that challenge and inspire me.
          </p>
          
          <div className="stats">
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
              <h4>8.69</h4>
              <p>Current CGPA</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              <h4>3+</h4>
              <p>Internships</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
              <h4>5+</h4>
              <p>Projects</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h4>3+</h4>
              <p>Certifications</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
