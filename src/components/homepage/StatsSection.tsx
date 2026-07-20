'use client'

import { motion } from 'framer-motion'
import { ScrollReveal } from '../ScrollReveal'
import { AnimatedNumber } from '../AnimatedNumber'
import { stats } from '@/data/homepage'

export function StatsSection() {
  return (
    <div className="py-32 px-6 bg-white dark:bg-dark-950">
      <ScrollReveal direction="up">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-20" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}>
          Growth Metrics
        </h2>
      </ScrollReveal>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
        {stats.map((stat, index) => (
          <ScrollReveal key={stat.label} direction="up" delay={index * 0.1}>
            <motion.div
              className="flex flex-col items-center text-center p-8 rounded-2xl bg-dark-50 dark:bg-dark-900/50 hover:bg-dark-100 dark:hover:bg-dark-900 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-accent-500 mb-3" style={{ fontFamily: 'HarmonyOS Sans, sans-serif', letterSpacing: '-0.02em' }}>
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-sm md:text-base text-dark-500 dark:text-dark-400 font-medium" style={{ fontFamily: 'Inter, sans-serif' }}>
                {stat.label}
              </div>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal direction="up" delay={0.5}>
        <div className="text-center mt-16">
          <p className="text-dark-400 dark:text-dark-500 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>
            4段运营项目经验 · 累计服务1700+用户 · 7.7万元+项目流水
          </p>
        </div>
      </ScrollReveal>
    </div>
  )
}