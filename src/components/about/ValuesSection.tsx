'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { GlassCard } from '../GlassCard'
import { coreValues } from '@/data/about'
import { Heart, BarChart3, RefreshCw, Bot } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Heart,
  BarChart3,
  RefreshCw,
  Bot,
}

export function ValuesSection() {
  return (
    <div className="py-32 px-6 bg-cream-50 dark:bg-dark-950">
      <ScrollReveal direction="up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}>
          Core Values
        </h2>
        <p className="text-dark-500 dark:text-dark-400 text-center max-w-2xl mx-auto mb-20" style={{ fontFamily: 'Inter, sans-serif' }}>
          驱动我持续前进的核心信念
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {coreValues.map((value, index) => {
          const IconComponent = iconMap[value.icon] || Heart
          
          return (
            <ScrollReveal key={value.id} direction="up" delay={index * 0.1}>
              <GlassCard className="text-center p-8">
                <motion.div
                  className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-accent-100 dark:bg-accent-500/20 flex items-center justify-center"
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  <IconComponent className="w-8 h-8 text-accent-500" />
                </motion.div>
                <h3 className="text-lg font-bold text-dark-900 dark:text-white mb-3" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                  {value.title}
                </h3>
                <p className="text-dark-500 dark:text-dark-400 text-sm leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                  {value.description}
                </p>
              </GlassCard>
            </ScrollReveal>
          )
        })}
      </div>
    </div>
  )
}