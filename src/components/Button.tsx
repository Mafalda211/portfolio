'use client'

import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  onClick?: () => void
  href?: string
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  onClick,
  href,
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300'
  
  const variants = {
    primary: 'bg-gradient-primary text-white hover:shadow-lg hover:shadow-primary-500/30',
    secondary: 'bg-white/80 text-dark-800 dark:bg-dark-800/80 dark:text-white hover:bg-white dark:hover:bg-dark-700',
    outline: 'border border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white',
  }

  const Component = href ? 'a' : 'button'

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Component
        href={href}
        onClick={onClick}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {children}
      </Component>
    </motion.div>
  )
}
