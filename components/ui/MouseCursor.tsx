'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export const MouseCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseEnter = () => setIsHovering(true)
    const handleMouseLeave = () => setIsHovering(false)
    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseenter', handleMouseEnter)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mousedown', handleMouseDown)
    document.addEventListener('mouseup', handleMouseUp)

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], .interactive')

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => setIsHovering(true))
      el.addEventListener('mouseleave', () => setIsHovering(false))
    })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseenter', handleMouseEnter)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mousedown', handleMouseDown)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [])

  return (
    <>
      {/* Main cursor */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-50"
        style={{ backgroundColor: 'var(--primary)' }}
        animate={{ x: mousePosition.x - 1.5, y: mousePosition.y - 1.5 }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
      />

      {/* Cursor trail */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-40 opacity-50"
        style={{ backgroundColor: 'var(--accent)', filter: 'blur(8px)' }}
        animate={{ x: mousePosition.x - 3, y: mousePosition.y - 3, scale: isHovering ? 1.5 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.05 }}
      />

      {/* Click effect */}
      {isClicking && (
        <motion.div
          className="fixed top-0 left-0 w-8 h-8 border-2 border-blue-400 rounded-full pointer-events-none z-30"
          initial={{
            x: mousePosition.x - 16,
            y: mousePosition.y - 16,
            scale: 0,
            opacity: 1
          }}
          animate={{
            scale: 1.5,
            opacity: 0
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut"
          }}
        />
      )}

      {/* Hover effect */}
      {isHovering && (
        <motion.div
          className="fixed top-0 left-0 w-16 h-16 border border-blue-300 rounded-full pointer-events-none z-20"
          initial={{
            x: mousePosition.x - 32,
            y: mousePosition.y - 32,
            scale: 0,
            opacity: 0.3
          }}
          animate={{
            scale: 1,
            opacity: 0.1
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut"
          }}
        />
      )}
    </>
  )
}
