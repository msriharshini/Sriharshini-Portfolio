import React, { useEffect, useState } from 'react'
import './CustomCursor.css'

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isPointer, setIsPointer] = useState(false)
  const [trail, setTrail] = useState([])

  useEffect(() => {
    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      
      // Add to trail
      setTrail(prev => {
        const newTrail = [...prev, { x: e.clientX, y: e.clientY, id: Date.now() }]
        return newTrail.slice(-10) // Keep last 10 positions
      })
    }

    const updateCursorType = (e) => {
      const target = e.target
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.classList.contains('btn') ||
        target.classList.contains('social-link')
      )
    }

    window.addEventListener('mousemove', updateCursor)
    window.addEventListener('mouseover', updateCursorType)

    return () => {
      window.removeEventListener('mousemove', updateCursor)
      window.removeEventListener('mouseover', updateCursorType)
    }
  }, [])

  return (
    <>
      {/* Trail effect */}
      {trail.map((point, index) => (
        <div
          key={point.id}
          className="cursor-trail"
          style={{
            left: point.x,
            top: point.y,
            opacity: index / trail.length * 0.5,
            transform: `scale(${index / trail.length})`
          }}
        />
      ))}
      
      {/* Main cursor */}
      <div
        className={`custom-cursor ${isPointer ? 'pointer' : ''}`}
        style={{
          left: position.x,
          top: position.y
        }}
      >
        <div className="cursor-inner"></div>
      </div>
      
      {/* Outer ring */}
      <div
        className={`custom-cursor-outer ${isPointer ? 'pointer' : ''}`}
        style={{
          left: position.x,
          top: position.y
        }}
      />
    </>
  )
}

export default CustomCursor
