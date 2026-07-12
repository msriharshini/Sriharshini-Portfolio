import React, { useState } from 'react'
import './Certifications.css'

const Certifications = () => {
  const [selectedCert, setSelectedCert] = useState(null)

  const certifications = [
    {
      title: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
      issuer: 'Microsoft',
      date: 'July 2026',
      image: '/images/Az-900.jpeg',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
          <path d="M3 10l3-3M21 10l-3-3M3 14l3 3M21 14l-3 3" />
        </svg>
      )
    },
    {
      title: 'Career Essentials in Software Development',
      issuer: 'Microsoft & LinkedIn',
      date: 'October 2024',
      image: '/images/WhatsApp Image 2025-12-14 at 8.14.57 PM (1).jpeg',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
        </svg>
      )
    },
    {
      title: 'AWS Academy Cloud Foundations',
      issuer: 'Amazon Web Services (AWS)',
      date: 'October 2024',
      image: '/images/WhatsApp Image 2025-12-14 at 8.14.57 PM (2).jpeg',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"></path>
        </svg>
      )
    },
    {
      title: 'Cloud Computing Course Certificate',
      issuer: 'NPTEL',
      date: 'December 2025',
      image: '/images/WhatsApp Image 2025-12-14 at 8.22.19 PM.jpeg',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
        </svg>
      )
    },
    {
      title: 'SQL Programming',
      issuer: 'LinkedIn Learning',
      date: 'December 2024',
      image: '/images/WhatsApp Image 2025-12-14 at 8.14.57 PM.jpeg',
      icon: (
        <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
          <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
          <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
        </svg>
      )
    }
  ]

  return (
    <section id="certifications" className="certifications">
      <h2 className="gradient-text">Certifications</h2>
      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div key={index} className="cert-card glass" style={{animationDelay: `${index * 0.15}s`}}>
            <div className="cert-icon">{cert.icon}</div>
            <div className="cert-content">
              <h3>{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
              <span className="cert-date">{cert.date}</span>
              <button className="view-cert-btn" onClick={() => setSelectedCert(cert)}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                View Certificate
              </button>
            </div>
            <div className="cert-badge">
              <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="var(--primary-purple)" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
          </div>
        ))}
      </div>

      {selectedCert && (
        <div className="cert-modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal glass" onClick={(e) => e.stopPropagation()}>
            <button className="back-arrow" onClick={() => setSelectedCert(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 12H5M12 19l-7-7 7-7"/>
              </svg>
              Back
            </button>
            <div className="cert-modal-content">
              <h3 className="gradient-text">{selectedCert.title}</h3>
              <p className="cert-modal-issuer">{selectedCert.issuer} • {selectedCert.date}</p>
              <div className="cert-image-container">
                <img src={selectedCert.image} alt={selectedCert.title} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Certifications
