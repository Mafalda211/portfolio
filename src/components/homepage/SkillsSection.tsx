'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { GlassCard } from '../GlassCard'
import { skills } from '@/data/homepage'
import { BookOpen, Lightbulb, Users, BarChart3, Bot, Palette } from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  Lightbulb,
  Users,
  BarChart3,
  Bot,
  Palette,
}

export function SkillsSection() {
  return (
    <div className="py-32 px-6 bg-cream-50 dark:bg-dark-950">
      <ScrollReveal direction="up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}>
          Core Capabilities
        </h2>
        <p className="text-dark-500 dark:text-dark-400 text-center max-w-2xl mx-auto mb-20" style={{ fontFamily: 'Inter, sans-serif' }}>
          六大核心能力，覆盖运营全链路
        </p>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {skills.map((skill, index) => {
          const IconComponent = iconMap[skill.icon] || BookOpen
          
          return (
            <ScrollReveal key={skill.id} direction="up" delay={index * 0.1}>
              <GlassCard className="h-full p-8 group">
                <div className="flex flex-col items-start">
                  <motion.div
                    className="w-14 h-14 rounded-2xl bg-accent-100 dark:bg-accent-500/20 flex items-center justify-center mb-6 group-hover:bg-accent-200 dark:group-hover:bg-accent-500/30 transition-colors duration-300"
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <IconComponent className="w-7 h-7 text-accent-500" />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-3 text-dark-900 dark:text-white" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.01em' }}>
                    {skill.title}
                  </h3>
                  <p className="text-dark-500 dark:text-dark-400 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {skill.description}
                  </p>
                </div>
              </GlassCard>
            </ScrollReveal>
          )
        })}
      </div>
    </div>
  )
}