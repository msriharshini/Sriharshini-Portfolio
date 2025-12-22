import React, { useEffect } from 'react'
import './FloatingShapes.css'

const FloatingShapes = () => {
  useEffect(() => {
    const shapes = document.querySelectorAll('.floating-shape')
    
    shapes.forEach((shape, index) => {
      const randomX = Math.random() * 100
      const randomY = Math.random() * 100
      const randomDelay = Math.random() * 5
      const randomDuration = 15 + Math.random() * 10
      
      shape.style.left = `${randomX}%`
      shape.style.top = `${randomY}%`
      shape.style.animationDelay = `${randomDelay}s`
      shape.style.animationDuration = `${randomDuration}s`
    })
  }, [])

  return (
    <div className="floating-shapes-container">
      {/* Circles */}
      <div className="floating-shape circle"></div>
      <div className="floating-shape circle"></div>
      <div className="floating-shape circle"></div>
      
      {/* Triangles */}
      <div className="floating-shape triangle"></div>
      <div className="floating-shape triangle"></div>
      
      {/* Squares */}
      <div className="floating-shape square"></div>
      <div className="floating-shape square"></div>
      
      {/* Hexagons */}
      <div className="floating-shape hexagon"></div>
      <div className="floating-shape hexagon"></div>
    </div>
  )
}

export default FloatingShapes
