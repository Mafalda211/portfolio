'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { GlassCard } from '../GlassCard'
import { skills } from '@/data/about'
import { Zap } from 'lucide-react'

export function SkillsSection() {
  return (
    <div className="py-24 px-6">
      <ScrollReveal direction="up">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
          Skills
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {skills.map((skillCategory, index) => (
          <ScrollReveal key={skillCategory.category} direction="up" delay={index * 0.1}>
            <GlassCard>
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5 text-accent-500" />
                <h3 className="font-semibold text-dark-800 dark:text-white" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                  {skillCategory.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {skillCategory.items.map((item, idx) => (
                  <motion.span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-dark-50 dark:bg-dark-800 text-dark-600 dark:text-dark-300 text-sm"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + idx * 0.05 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}
