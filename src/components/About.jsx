import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <h2 className="gradient-text">About Me</h2>
      <div className="about-content glass">
        <div className="about-text">
          <p>
            Hi, I'm <strong>M. Sriharshini</strong>, a final-year Computer Science and Engineering student and <strong>Software Developer Intern at Byte Bash Technologies</strong>. I enjoy building scalable web and mobile applications, exploring AI-powered solutions, and solving real-world problems through technology. My experience spans full-stack development, healthcare and logistics applications, and modern technologies including <strong>React, React Native, Node.js, Python, Flask, Supabase, and PostgreSQL</strong>. Beyond development, I actively participate in <strong>Toastmasters</strong> and technical communities, continuously improving my communication, leadership, and collaboration skills while learning something new every day.
          </p>
          
          <div className="stats">
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
              </svg>
              <h4>3+</h4>
              <p>Projects</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
              </svg>
              <h4>2</h4>
              <p>Internships</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
              <h4>5+</h4>
              <p>Certificates</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
              </svg>
              <h4>8.87</h4>
              <p>CGPA</p>
            </div>
            <div className="stat-item glass">
              <svg className="stat-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
              <h4>20+</h4>
              <p>Technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
