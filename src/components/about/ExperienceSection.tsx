'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { GlassCard } from '../GlassCard'
import { experiences } from '@/data/about'
import { Briefcase, Calendar, Award } from 'lucide-react'

export function ExperienceSection() {
  return (
    <div className="py-32 px-6 bg-white dark:bg-dark-950">
      <ScrollReveal direction="up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-6" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}>
          Experience
        </h2>
        <p className="text-dark-500 dark:text-dark-400 text-center max-w-2xl mx-auto mb-20" style={{ fontFamily: 'Inter, sans-serif' }}>
          从校园创业到AI产品运营，持续探索增长的可能性
        </p>
      </ScrollReveal>

      <div className="max-w-4xl mx-auto space-y-6">
        {experiences.map((exp, index) => (
          <ScrollReveal key={exp.id} direction="up" delay={index * 0.1}>
            <GlassCard className="p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div className="p-4 rounded-2xl bg-accent-100 dark:bg-accent-500/20">
                    <Briefcase className="w-8 h-8 text-accent-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-dark-900 dark:text-white mb-1" style={{ fontFamily: 'HarmonyOS Sans, sans-serif' }}>
                        {exp.role}
                      </h3>
                      <p className="text-dark-500 dark:text-dark-400" style={{ fontFamily: 'Inter, sans-serif' }}>
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-dark-400 dark:text-dark-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>{exp.period}</span>
                    </div>
                  </div>
                  <p className="text-dark-600 dark:text-dark-400 mb-6 leading-relaxed" style={{ fontFamily: 'Inter, sans-serif' }}>
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {exp.achievements.map((achievement, idx) => (
                      <motion.span
                        key={idx}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-50 dark:bg-dark-900/50 text-dark-600 dark:text-dark-300 text-sm font-medium"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                      >
                        <Award className="w-4 h-4 text-accent-500" />
                        {achievement}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  )
}