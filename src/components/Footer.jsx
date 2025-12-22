import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-main">
          <div className="footer-brand">
            <h3 className="gradient-text">Sriharshini.dev</h3>
            <p>Full Stack Developer | Tech Enthusiast | Problem Solver</p>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h4>Quick Links</h4>
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
            </div>

            <div className="footer-column">
              <h4>Connect</h4>
              <a href="https://github.com/msriharshini" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/sriharshini-m-a52271294/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="mailto:msriharshini06@gmail.com">Email</a>
              <a href="tel:+919933270027">Phone</a>
            </div>

            <div className="footer-column">
              <h4>Location</h4>
              <p>Kanyakumari District</p>
              <p>Tamil Nadu - 629502</p>
              <p>India</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 M. Sriharshini. All rights reserved.</p>
          <p>Built with ❤️ using React + Vite</p>
        </div>
      </div>

      {/* Animated Background Lines */}
      <div className="footer-lines">
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>
    </footer>
  )
}

export default Footer
