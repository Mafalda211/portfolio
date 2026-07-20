'use client'

import { motion } from 'framer-motion'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export function GlassCard({ children, className = '', onClick }: GlassCardProps) {
  return (
    <motion.div
      className={`relative overflow-hidden rounded-2xl p-6 bg-white/80 dark:bg-dark-900/80 backdrop-blur-xl border border-dark-100 dark:border-dark-800 transition-all duration-300 group card-hover ${className}`}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.05), rgba(245, 158, 11, 0.02))',
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}