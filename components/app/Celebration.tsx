'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/lib/hooks/useReducedMotion'

interface CelebrationProps {
  show: boolean
  type?: 'confetti' | 'stars' | 'sparkles'
  duration?: number
}

interface Particle {
  id: number
  x: number
  color: string
  delay: number
  duration: number
  size: number
}

const COLORS = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8']

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    delay: Math.random() * 0.5,
    duration: 1.5 + Math.random() * 1,
    size: 8 + Math.random() * 8,
  }))
}

export function Celebration({ show, type = 'confetti', duration = 3000 }: CelebrationProps) {
  const [particles, setParticles] = useState<Particle[]>([])
  const [visible, setVisible] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (show && !prefersReducedMotion) {
      setParticles(generateParticles(50))
      setVisible(true)

      const timer = setTimeout(() => {
        setVisible(false)
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [show, duration, prefersReducedMotion])

  // For users who prefer reduced motion, show a simple badge instead
  if (prefersReducedMotion && show) {
    return (
      <motion.div
        className="absolute top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-yellow-900 px-4 py-2 rounded-full font-bold text-sm shadow-lg z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
      >
        Great job!
      </motion.div>
    )
  }

  return (
    <AnimatePresence>
      {visible && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-50" aria-hidden="true">
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute"
              style={{
                left: `${particle.x}%`,
                width: particle.size,
                height: particle.size,
              }}
              initial={{ top: '-5%', rotate: 0, opacity: 1 }}
              animate={{
                top: '110%',
                rotate: 720,
                opacity: [1, 1, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                ease: 'easeOut',
              }}
            >
              {type === 'confetti' && (
                <div
                  className="w-full h-full"
                  style={{
                    backgroundColor: particle.color,
                    borderRadius: Math.random() > 0.5 ? '50%' : '2px',
                    transform: `rotate(${Math.random() * 360}deg)`,
                  }}
                />
              )}
              {type === 'stars' && (
                <svg viewBox="0 0 24 24" fill={particle.color} className="w-full h-full">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
              {type === 'sparkles' && (
                <div
                  className="w-full h-full rounded-full"
                  style={{
                    backgroundColor: particle.color,
                    boxShadow: `0 0 ${particle.size}px ${particle.color}`,
                  }}
                />
              )}
            </motion.div>
          ))}

          {/* Center burst effect */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-32 h-32 -translate-x-1/2 -translate-y-1/2"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="w-full h-full rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 opacity-50" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

// Achievement badge that appears after celebration
export function AchievementBadge({ accuracy }: { accuracy: number }) {
  const getBadge = () => {
    if (accuracy === 100) return { text: 'Perfect!', color: 'bg-gradient-to-r from-yellow-400 to-orange-500', icon: '🏆' }
    if (accuracy >= 90) return { text: 'Excellent!', color: 'bg-gradient-to-r from-green-400 to-emerald-500', icon: '⭐' }
    if (accuracy >= 75) return { text: 'Great!', color: 'bg-gradient-to-r from-blue-400 to-cyan-500', icon: '👏' }
    return null
  }

  const badge = getBadge()
  if (!badge) return null

  return (
    <motion.div
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white font-bold shadow-lg ${badge.color}`}
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
    >
      <span className="text-lg">{badge.icon}</span>
      <span>{badge.text}</span>
    </motion.div>
  )
}
